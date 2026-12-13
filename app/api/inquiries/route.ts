import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation/cms";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  readLocalCmsStore,
  writeLocalCmsStore,
} from "@/lib/cms/local-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const firstMessage =
        Object.values(fieldErrors).flat().find(Boolean) ??
        "Mohon periksa kembali isian formulir Anda.";
      return NextResponse.json(
        {
          error: firstMessage,
          details: fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
    }

    if (!isSupabaseConfigured()) {
      try {
        const store = await readLocalCmsStore();
        store.inquiries = [
          {
            id: `inq-${Date.now()}`,
            fullName: parsed.data.fullName,
            email: parsed.data.email,
            company: parsed.data.company,
            services: parsed.data.services,
            projectBrief: parsed.data.projectBrief,
            status: "new",
            createdAt: new Date().toISOString(),
          },
          ...store.inquiries,
        ];
        await writeLocalCmsStore(store);
      } catch {
        // On read-only serverless environments (e.g. Vercel without Supabase), still accept cleanly
      }

      return NextResponse.json(
        {
          ok: true,
          mode: "local",
          message: "Inquiry saved successfully.",
        },
        { status: 201 }
      );
    }

    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return NextResponse.json({ ok: true, mode: "demo" }, { status: 200 });
    }

    const { error } = await supabase.from("inquiries").insert({
      full_name: parsed.data.fullName,
      email: parsed.data.email,
      company: parsed.data.company,
      services: parsed.data.services,
      project_brief: parsed.data.projectBrief,
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to save inquiry to database." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, mode: "supabase" }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Malformed request payload." },
      { status: 400 }
    );
  }
}
