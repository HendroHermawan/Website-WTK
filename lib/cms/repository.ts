import {
  createSupabasePublicClient,
  createSupabaseAdminClient,
} from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { readLocalCmsStore, type LocalCmsStore } from "./local-store";
import {
  DEMO_PROJECTS,
  DEMO_SERVICES,
  DEMO_JOURNAL,
  DEMO_SITE_SETTINGS,
} from "./demo-data";
import type {
  CmsProject,
  CmsService,
  CmsJournalArticle,
  CmsSiteSettings,
  CmsMediaAsset,
  CmsInquiry,
} from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapProjectRow(row: any): CmsProject {
  return {
    id: row.id,
    slug: row.slug,
    indexCode: row.index_code ?? "01",
    sortOrder: row.sort_order ?? 0,
    title: row.title,
    clientName: row.client_name,
    sector: row.sector ?? "",
    category: row.category,
    year: row.year,
    summary: row.summary,
    overview: row.overview ?? "",
    backgroundChallenge: Array.isArray(row.background_challenge)
      ? row.background_challenge
      : [],
    creativeStrategy: row.creative_strategy ?? { headline: "", points: [] },
    visualExploration: row.visual_exploration ?? {
      summary: "",
      pillars: [],
      images: [],
    },
    finalOutcome: row.final_outcome ?? { summary: "", highlights: [] },
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    coverImageUrl: row.cover_image_url ?? "",
    coverAlt: row.cover_alt ?? "",
    aspect: row.aspect === "4/5" ? "4/5" : "16/10",
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    videoUrls: Array.isArray(row.video_urls) ? row.video_urls : [],
    featured: Boolean(row.featured),
    isDemo: Boolean(row.is_demo),
    seoTitle: row.seo_title ?? "",
    seoDescription: row.seo_description ?? "",
    seoOgImage: row.seo_og_image ?? "",
    status: row.status === "published" ? "published" : "draft",
    updatedAt: row.updated_at,
  };
}

function mapServiceRow(row: any): CmsService {
  return {
    id: row.id,
    indexCode: row.index_code ?? "01",
    sortOrder: row.sort_order ?? 0,
    title: row.title,
    summary: row.summary,
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    images: Array.isArray(row.images) ? row.images : [],
    status: row.status === "published" ? "published" : "draft",
    updatedAt: row.updated_at,
  };
}

function mapJournalRow(row: any): CmsJournalArticle {
  return {
    id: row.id,
    slug: row.slug,
    indexCode: row.index_code ?? "01",
    category: row.category,
    publishedLabel: row.published_label ?? "",
    readTime: row.read_time ?? "4 min read",
    title: row.title,
    excerpt: row.excerpt,
    body: Array.isArray(row.body) ? row.body : [],
    coverImageUrl: row.cover_image_url ?? "",
    coverAlt: row.cover_alt ?? "",
    seoTitle: row.seo_title ?? "",
    seoDescription: row.seo_description ?? "",
    seoOgImage: row.seo_og_image ?? "",
    status: row.status === "published" ? "published" : "draft",
    updatedAt: row.updated_at,
  };
}

function mapSettingsRow(row: any): CmsSiteSettings {
  return {
    legalName: row.legal_name,
    shortName: row.short_name,
    tagline: row.tagline,
    email: row.email,
    phone: row.phone,
    address: row.address,
    operatingHours: row.operating_hours,
    socials: Array.isArray(row.socials) ? row.socials : [],
    seoSiteTitle: row.seo_site_title,
    seoTitleTemplate: row.seo_title_template,
    seoDefaultDescription: row.seo_default_description,
    seoDefaultOgImage: row.seo_default_og_image,
    canonicalUrl: row.canonical_url,
    homepage: row.homepage
      ? {
          ...DEMO_SITE_SETTINGS.homepage!,
          ...row.homepage,
        }
      : DEMO_SITE_SETTINGS.homepage,
    updatedAt: row.updated_at,
  };
}

function mapMediaRow(row: any): CmsMediaAsset {
  return {
    id: row.id,
    fileName: row.file_name,
    storagePath: row.storage_path,
    publicUrl: row.public_url,
    altText: row.alt_text ?? "",
    mimeType: row.mime_type ?? "image/jpeg",
    sizeBytes: Number(row.size_bytes ?? 0),
    createdAt: row.created_at,
  };
}

function mapInquiryRow(row: any): CmsInquiry {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    company: row.company ?? "",
    services: Array.isArray(row.services) ? row.services : [],
    projectBrief: row.project_brief,
    status: row.status ?? "new",
    createdAt: row.created_at,
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

export async function getPublicProjects(): Promise<CmsProject[]> {
  if (!isSupabaseConfigured()) return DEMO_PROJECTS;
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEMO_PROJECTS;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return DEMO_PROJECTS;
  return data.map(mapProjectRow);
}

export async function getPublicServices(): Promise<CmsService[]> {
  if (!isSupabaseConfigured()) return DEMO_SERVICES;
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEMO_SERVICES;

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return DEMO_SERVICES;
  return data.map(mapServiceRow);
}

export async function getPublicJournal(): Promise<CmsJournalArticle[]> {
  if (!isSupabaseConfigured()) return DEMO_JOURNAL;
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEMO_JOURNAL;

  const { data, error } = await supabase
    .from("journal_articles")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return DEMO_JOURNAL;
  return data.map(mapJournalRow);
}

export async function getPublicSiteSettings(): Promise<CmsSiteSettings> {
  if (!isSupabaseConfigured()) return DEMO_SITE_SETTINGS;
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEMO_SITE_SETTINGS;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) return DEMO_SITE_SETTINGS;
  return mapSettingsRow(data);
}

/**
 * Unified public CMS store loader for the Hybrid Homepage:
 * Reads live Supabase CMS when configured (so /admin edits reflect immediately in production),
 * and falls back seamlessly to the local CMS store during offline/local dev.
 */
export async function getPublicCmsStore(): Promise<LocalCmsStore> {
  if (!isSupabaseConfigured()) {
    return readLocalCmsStore();
  }
  const [projects, services, journal, settings] = await Promise.all([
    getPublicProjects(),
    getPublicServices(),
    getPublicJournal(),
    getPublicSiteSettings(),
  ]);
  return {
    projects,
    services,
    journal,
    settings,
    media: [],
    inquiries: [],
  };
}

/**
 * Admin snapshot loader — uses authenticated server client when Supabase is configured,
 * or returns DEMO datasets when Supabase is not yet connected.
 */
export async function getAdminSnapshot() {
  if (!isSupabaseConfigured()) {
    const local = await readLocalCmsStore();
    return {
      mode: "local" as const,
      projects: local.projects,
      services: local.services,
      journal: local.journal,
      settings: local.settings,
      media: local.media,
      inquiries: local.inquiries,
    };
  }

  const supabase = await createSupabaseAdminClient();
  if (!supabase) {
    const local = await readLocalCmsStore();
    return {
      mode: "local" as const,
      projects: local.projects,
      services: local.services,
      journal: local.journal,
      settings: local.settings,
      media: local.media,
      inquiries: local.inquiries,
    };
  }

  const [projectsRes, servicesRes, journalRes, settingsRes, mediaRes, inquiriesRes] =
    await Promise.all([
      supabase.from("projects").select("*").order("sort_order", { ascending: true }),
      supabase.from("services").select("*").order("sort_order", { ascending: true }),
      supabase.from("journal_articles").select("*").order("created_at", { ascending: false }),
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("media_assets").select("*").order("created_at", { ascending: false }),
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
    ]);

  return {
    mode: "supabase" as const,
    projects: (projectsRes.data ?? []).map(mapProjectRow),
    services: (servicesRes.data ?? []).map(mapServiceRow),
    journal: (journalRes.data ?? []).map(mapJournalRow),
    settings: settingsRes.data
      ? mapSettingsRow(settingsRes.data)
      : DEMO_SITE_SETTINGS,
    media: (mediaRes.data ?? []).map(mapMediaRow),
    inquiries: (inquiriesRes.data ?? []).map(mapInquiryRow),
  };
}
