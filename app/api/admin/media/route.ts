import { NextResponse } from "next/server";
import { writeFile, mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { put, del } from "@vercel/blob";
import { getAdminSession } from "@/lib/cms/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  readLocalCmsStore,
  writeLocalCmsStore,
} from "@/lib/cms/local-store";
import {
  ALLOWED_MEDIA_MIMES,
  ALLOWED_VIDEO_MIMES,
  MAX_IMAGE_SIZE_BYTES,
  MAX_VIDEO_SIZE_BYTES,
} from "@/lib/validation/cms";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (session.configured && (!session.authenticated || !session.isAdmin)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const altText = String(formData.get("altText") ?? "").trim().slice(0, 240);

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Image file is required." },
        { status: 400 }
      );
    }

    if (
      !ALLOWED_MEDIA_MIMES.includes(
        file.type as (typeof ALLOWED_MEDIA_MIMES)[number]
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Format tidak didukung. Gunakan JPG, PNG, WebP, AVIF, atau Video MP4 / WebM.",
        },
        { status: 400 }
      );
    }

    const isVideo = ALLOWED_VIDEO_MIMES.includes(
      file.type as (typeof ALLOWED_VIDEO_MIMES)[number]
    );
    const maxBytes = isVideo ? MAX_VIDEO_SIZE_BYTES : MAX_IMAGE_SIZE_BYTES;
    if (file.size > maxBytes) {
      return NextResponse.json(
        {
          error: isVideo
            ? "Ukuran video melebihi batas maksimal 100MB (maks. 60 detik)."
            : "Ukuran gambar melebihi batas maksimal 5MB.",
        },
        { status: 400 }
      );
    }

    const sanitizedName = file.name
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .toLowerCase();
    const fileName = `${Date.now()}-${sanitizedName}`;

    // Cloud Vercel Blob OR Local instant-save mode (zero setup!)
    if (!isSupabaseConfigured()) {
      const buffer = Buffer.from(await file.arrayBuffer());
      let publicUrl = `/api/uploads/${fileName}`;
      let storagePath = `public/images/uploads/${fileName}`;
      let mode: "blob" | "local" = "local";

      if (process.env.BLOB_READ_WRITE_TOKEN) {
        const blob = await put(`wtk-uploads/${fileName}`, buffer, {
          access: "public",
          contentType: file.type,
        });
        publicUrl = blob.url;
        storagePath = blob.url;
        mode = "blob";
      } else {
        const uploadsDir = path.join(
          process.cwd(),
          "public",
          "images",
          "uploads"
        );
        await mkdir(uploadsDir, { recursive: true });
        await writeFile(path.join(uploadsDir, fileName), buffer);
      }

      const asset = {
        id: `${mode}-media-${Date.now()}`,
        fileName: file.name,
        storagePath,
        publicUrl,
        altText: altText || file.name,
        mimeType: file.type,
        sizeBytes: file.size,
        createdAt: new Date().toISOString(),
      };

      const store = await readLocalCmsStore();
      store.media = [asset, ...store.media];
      await writeLocalCmsStore(store);

      return NextResponse.json(
        {
          ok: true,
          mode,
          message: "Gambar berhasil disimpan permanen!",
          data: {
            id: asset.id,
            file_name: asset.fileName,
            storage_path: asset.storagePath,
            public_url: asset.publicUrl,
            alt_text: asset.altText,
            mime_type: asset.mimeType,
            size_bytes: asset.sizeBytes,
          },
        },
        { status: 201 }
      );
    }

    const supabase = await createSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Storage unavailable." },
        { status: 503 }
      );
    }

    const storagePath = `uploads/${fileName}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from("wtk-media")
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 400 });
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("wtk-media").getPublicUrl(storagePath);

    const { data: assetRow, error: dbError } = await supabase
      .from("media_assets")
      .insert({
        file_name: file.name,
        storage_path: storagePath,
        public_url: publicUrl,
        alt_text: altText,
        mime_type: file.type,
        size_bytes: file.size,
        uploaded_by: session.userId ?? null,
      })
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 400 });
    }

    return NextResponse.json(
      { ok: true, mode: "supabase", data: assetRow },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (session.configured && (!session.authenticated || !session.isAdmin)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, storagePath } = (await request.json()) as {
      id?: string;
      storagePath?: string;
    };

    if (!id) {
      return NextResponse.json(
        { error: "Asset id is required." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const store = await readLocalCmsStore();
      store.media = store.media.filter((m) => m.id !== id);
      await writeLocalCmsStore(store);

      if (storagePath && storagePath.startsWith("https://") && process.env.BLOB_READ_WRITE_TOKEN) {
        try {
          await del(storagePath);
        } catch {
          // Ignore if already removed
        }
      } else if (storagePath && storagePath.startsWith("public/images/uploads/")) {
        try {
          await unlink(path.join(process.cwd(), storagePath));
        } catch {
          // Ignore if already removed
        }
      }

      return NextResponse.json({ ok: true, mode: "local", deletedId: id });
    }

    const supabase = await createSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Storage unavailable" },
        { status: 503 }
      );
    }

    if (storagePath) {
      await supabase.storage.from("wtk-media").remove([storagePath]);
    }
    const { error } = await supabase.from("media_assets").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, mode: "supabase", deletedId: id });
  } catch {
    return NextResponse.json({ error: "Delete failed." }, { status: 400 });
  }
}
