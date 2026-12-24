import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/cms/auth";
import { getAdminSnapshot } from "@/lib/cms/repository";
import {
  readLocalCmsStore,
  writeLocalCmsStore,
} from "@/lib/cms/local-store";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
import {
  projectSchema,
  serviceSchema,
  journalArticleSchema,
  siteSettingsSchema,
} from "@/lib/validation/cms";
import type {
  CmsProject,
  CmsService,
  CmsJournalArticle,
  CmsSiteSettings,
} from "@/lib/cms/types";

export async function GET() {
  const session = await getAdminSession();
  if (session.configured && (!session.authenticated || !session.isAdmin)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const snapshot = await getAdminSnapshot();
  return NextResponse.json({
    session: {
      configured: session.configured,
      authenticated: session.authenticated,
      isAdmin: session.isAdmin,
      email: session.email ?? null,
      role: session.role ?? null,
    },
    snapshot,
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();

  if (session.configured && (!session.authenticated || !session.isAdmin)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { entity, payload } = body as { entity?: string; payload?: unknown };

    if (!entity || !payload) {
      return NextResponse.json(
        { error: "Missing entity or payload." },
        { status: 400 }
      );
    }

    // 1. PROJECT
    if (entity === "project") {
      const parsed = projectSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error: "Validation failed",
            details: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }

      if (!isSupabaseConfigured()) {
        const store = await readLocalCmsStore();
        const item: CmsProject = {
          ...parsed.data,
          id: parsed.data.id || `wtk-proj-${Date.now()}`,
          updatedAt: new Date().toISOString(),
        };
        const exists = store.projects.some((p) => p.id === item.id);
        store.projects = exists
          ? store.projects.map((p) => (p.id === item.id ? item : p))
          : [item, ...store.projects];
        const saved = await writeLocalCmsStore(store);
        revalidatePath("/", "layout");
        return NextResponse.json({ ok: true, mode: "local", saved, data: item });
      }

      const supabase = await createSupabaseAdminClient();
      if (!supabase) {
        return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
      }

      const d = parsed.data;
      const dbRow = {
        slug: d.slug,
        index_code: d.indexCode,
        sort_order: d.sortOrder,
        title: d.title,
        client_name: d.clientName,
        sector: d.sector,
        category: d.category,
        year: d.year,
        summary: d.summary,
        overview: d.overview,
        background_challenge: d.backgroundChallenge,
        creative_strategy: d.creativeStrategy,
        visual_exploration: d.visualExploration,
        final_outcome: d.finalOutcome,
        deliverables: d.deliverables,
        cover_image_url: d.coverImageUrl,
        cover_alt: d.coverAlt,
        aspect: d.aspect,
        gallery: d.gallery,
        video_urls: d.videoUrls,
        featured: d.featured,
        is_demo: d.isDemo,
        seo_title: d.seoTitle,
        seo_description: d.seoDescription,
        seo_og_image: d.seoOgImage,
        status: d.status,
      };

      const result =
        d.id && UUID_RE.test(d.id)
          ? await supabase
              .from("projects")
              .update(dbRow)
              .eq("id", d.id)
              .select()
              .single()
          : await supabase
              .from("projects")
              .upsert(dbRow, { onConflict: "slug" })
              .select()
              .single();

      if (result.error) {
        return NextResponse.json(
          { error: result.error.message },
          { status: 400 }
        );
      }
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, mode: "supabase", data: result.data });
    }

    // 2. SERVICE
    if (entity === "service") {
      const parsed = serviceSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error: "Validation failed",
            details: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }

      if (!isSupabaseConfigured()) {
        const store = await readLocalCmsStore();
        const item: CmsService = {
          ...parsed.data,
          id: parsed.data.id || `wtk-svc-${Date.now()}`,
          updatedAt: new Date().toISOString(),
        };
        const exists = store.services.some((s) => s.id === item.id);
        store.services = exists
          ? store.services.map((s) => (s.id === item.id ? item : s))
          : [...store.services, item];
        const saved = await writeLocalCmsStore(store);
        revalidatePath("/", "layout");
        return NextResponse.json({ ok: true, mode: "local", saved, data: item });
      }

      const supabase = await createSupabaseAdminClient();
      if (!supabase) {
        return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
      }

      const d = parsed.data;
      const dbRow = {
        index_code: d.indexCode,
        sort_order: d.sortOrder,
        title: d.title,
        summary: d.summary,
        deliverables: d.deliverables,
        images: d.images,
        status: d.status,
      };

      const result =
        d.id && UUID_RE.test(d.id)
          ? await supabase
              .from("services")
              .update(dbRow)
              .eq("id", d.id)
              .select()
              .single()
          : await supabase.from("services").insert(dbRow).select().single();

      if (result.error) {
        return NextResponse.json(
          { error: result.error.message },
          { status: 400 }
        );
      }
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, mode: "supabase", data: result.data });
    }

    // 3. JOURNAL
    if (entity === "journal") {
      const parsed = journalArticleSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error: "Validation failed",
            details: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }

      if (!isSupabaseConfigured()) {
        const store = await readLocalCmsStore();
        const item: CmsJournalArticle = {
          ...parsed.data,
          id: parsed.data.id || `wtk-jrn-${Date.now()}`,
          updatedAt: new Date().toISOString(),
        };
        const exists = store.journal.some((a) => a.id === item.id);
        store.journal = exists
          ? store.journal.map((a) => (a.id === item.id ? item : a))
          : [item, ...store.journal];
        const saved = await writeLocalCmsStore(store);
        revalidatePath("/", "layout");
        return NextResponse.json({ ok: true, mode: "local", saved, data: item });
      }

      const supabase = await createSupabaseAdminClient();
      if (!supabase) {
        return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
      }

      const d = parsed.data;
      const dbRow = {
        slug: d.slug,
        index_code: d.indexCode,
        category: d.category,
        published_label: d.publishedLabel,
        read_time: d.readTime,
        title: d.title,
        excerpt: d.excerpt,
        body: d.body,
        cover_image_url: d.coverImageUrl,
        cover_alt: d.coverAlt,
        seo_title: d.seoTitle,
        seo_description: d.seoDescription,
        seo_og_image: d.seoOgImage,
        status: d.status,
      };

      const result =
        d.id && UUID_RE.test(d.id)
          ? await supabase
              .from("journal_articles")
              .update(dbRow)
              .eq("id", d.id)
              .select()
              .single()
          : await supabase
              .from("journal_articles")
              .upsert(dbRow, { onConflict: "slug" })
              .select()
              .single();

      if (result.error) {
        return NextResponse.json(
          { error: result.error.message },
          { status: 400 }
        );
      }
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, mode: "supabase", data: result.data });
    }

    // 4. SITE SETTINGS (CONTACT + SEO)
    if (entity === "settings") {
      const parsed = siteSettingsSchema.safeParse(payload);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error: "Validation failed",
            details: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }

      if (!isSupabaseConfigured()) {
        const store = await readLocalCmsStore();
        const updatedSettings: CmsSiteSettings = {
          ...parsed.data,
          updatedAt: new Date().toISOString(),
        };
        store.settings = updatedSettings;
        const saved = await writeLocalCmsStore(store);
        revalidatePath("/", "layout");
        return NextResponse.json({
          ok: true,
          mode: "local",
          saved,
          data: updatedSettings,
        });
      }

      const supabase = await createSupabaseAdminClient();
      if (!supabase) {
        return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
      }

      const d = parsed.data;
      const { data, error } = await supabase
        .from("site_settings")
        .upsert({
          id: 1,
          legal_name: d.legalName,
          short_name: d.shortName,
          tagline: d.tagline,
          email: d.email,
          phone: d.phone,
          address: d.address,
          operating_hours: d.operatingHours,
          socials: d.socials,
          seo_site_title: d.seoSiteTitle,
          seo_title_template: d.seoTitleTemplate,
          seo_default_description: d.seoDefaultDescription,
          seo_default_og_image: d.seoDefaultOgImage,
          canonical_url: d.canonicalUrl,
          homepage: d.homepage ?? null,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, mode: "supabase", data });
    }

    return NextResponse.json({ error: "Unsupported entity." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (session.configured && (!session.authenticated || !session.isAdmin)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { entity, id } = (await request.json()) as {
      entity?: string;
      id?: string;
    };

    if (!entity || !id) {
      return NextResponse.json(
        { error: "Missing entity or id." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const store = await readLocalCmsStore();
      if (entity === "project") {
        store.projects = store.projects.filter((p) => p.id !== id);
      } else if (entity === "service") {
        store.services = store.services.filter((s) => s.id !== id);
      } else if (entity === "journal") {
        store.journal = store.journal.filter((a) => a.id !== id);
      } else if (entity === "inquiry") {
        store.inquiries = store.inquiries.filter((i) => i.id !== id);
      }
      await writeLocalCmsStore(store);
      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, mode: "local", deletedId: id });
    }

    const tableMap: Record<string, string> = {
      project: "projects",
      service: "services",
      journal: "journal_articles",
      inquiry: "inquiries",
    };

    const table = tableMap[entity];
    if (!table) {
      return NextResponse.json({ error: "Unsupported entity." }, { status: 400 });
    }

    const supabase = await createSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
    }

    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, mode: "supabase", deletedId: id });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
