import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { readLocalCmsStore } from "@/lib/cms/local-store";
import {
  getPublicProjects,
  getPublicServices,
  getPublicJournal,
  getPublicSiteSettings,
} from "@/lib/cms/repository";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isSupabaseConfigured()) {
    const store = await readLocalCmsStore();
    return NextResponse.json(
      {
        settings: store.settings,
        projects: store.projects.filter((p) => p.status === "published"),
        services: store.services.filter((s) => s.status === "published"),
        journal: store.journal.filter((a) => a.status === "published"),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const [settings, projects, services, journal] = await Promise.all([
    getPublicSiteSettings(),
    getPublicProjects(),
    getPublicServices(),
    getPublicJournal(),
  ]);

  return NextResponse.json(
    { settings, projects, services, journal },
    { headers: { "Cache-Control": "no-store" } }
  );
}
