import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/cms/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  ALLOWED_IMAGE_MIMES,
  MAX_IMAGE_SIZE_BYTES,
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
      return NextResponse.json({ error: "Image file is required." }, { status: 400 });
    }

    if (
      !ALLOWED_IMAGE_MIMES.includes(
        file.type as (typeof ALLOWED_IMAGE_MIMES)[number]
      )
    ) {
      return NextResponse.json(
        { error: "Unsupported file type. Allowed: JPEG, PNG, WebP, AVIF." },
        { status: 400 }
      );
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File exceeds 5MB maximum size limit." },
        { status: 400 }
      );
    }

    if (!session.configured) {
      return NextResponse.json(
        {
          ok: true,
          mode: "demo",
          message:
            "Image validated in DEMO mode. Connect Supabase Storage (wtk-media) to persist uploads.",
        },
        { status: 200 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: "Storage unavailable." }, { status: 503 });
    }

    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
    const storagePath = `uploads/${Date.now()}-${sanitizedName}`;

    const { error: uploadError } = await supabase.storage
      .from("wtk-media")
      .upload(storagePath, file, {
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

    return NextResponse.json({ ok: true, mode: "supabase", data: assetRow }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 400 });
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
      return NextResponse.json({ error: "Asset id is required." }, { status: 400 });
    }

    if (!session.configured) {
      return NextResponse.json({ ok: true, mode: "demo", deletedId: id });
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });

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
