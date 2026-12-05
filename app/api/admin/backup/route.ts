import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/cms/auth";
import { getAdminSnapshot } from "@/lib/cms/repository";

export async function GET() {
  const session = await getAdminSession();

  // Strictly block unauthenticated or non-admin requests when Supabase is configured
  if (session.configured && (!session.authenticated || !session.isAdmin)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const snapshot = await getAdminSnapshot();
  const payload = {
    exportedAt: new Date().toISOString(),
    source: snapshot.mode,
    entity: "PT Warna Timur Kreasindo (WTK)",
    data: {
      siteSettings: snapshot.settings,
      projects: snapshot.projects,
      services: snapshot.services,
      journalArticles: snapshot.journal,
      mediaAssets: snapshot.media,
      inquiries: snapshot.inquiries,
    },
  };

  const dateStamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="wtk-cms-backup-${dateStamp}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
