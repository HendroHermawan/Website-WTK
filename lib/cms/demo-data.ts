import { PROJECTS } from "@/data/projects";
import {
  SERVICES_LIST,
  JOURNAL_ARTICLES,
  SITE_INFO,
} from "@/data/homepage";
import type {
  CmsProject,
  CmsService,
  CmsJournalArticle,
  CmsSiteSettings,
  CmsMediaAsset,
  CmsInquiry,
} from "./types";

export const DEMO_PROJECTS: CmsProject[] = PROJECTS.map((p, idx) => ({
  id: `demo-project-${idx + 1}`,
  slug: p.slug,
  indexCode: p.index,
  sortOrder: idx + 1,
  title: p.title,
  clientName: p.client,
  sector: p.sector,
  category: p.category,
  year: p.year,
  summary: p.summary,
  overview: p.overview,
  backgroundChallenge: p.backgroundAndChallenge,
  creativeStrategy: p.creativeStrategy,
  visualExploration: p.visualExploration,
  finalOutcome: p.finalOutcome,
  deliverables: p.deliverables,
  coverImageUrl: p.coverImage,
  coverAlt: p.coverAlt,
  aspect: p.aspect,
  gallery: p.gallery,
  featured: p.featured,
  isDemo: true,
  seoTitle: `${p.title} (${p.category})`,
  seoDescription: p.summary,
  seoOgImage: p.coverImage,
  status: "published",
}));

export const DEMO_SERVICES: CmsService[] = SERVICES_LIST.map((s, idx) => ({
  id: `demo-service-${idx + 1}`,
  indexCode: s.index,
  sortOrder: idx + 1,
  title: s.title,
  summary: s.summary,
  deliverables: [...s.deliverables],
  status: "published",
}));

export const DEMO_JOURNAL: CmsJournalArticle[] = JOURNAL_ARTICLES.map(
  (a, idx) => ({
    id: `demo-journal-${idx + 1}`,
    slug: a.id,
    indexCode: a.index,
    category: a.category,
    publishedLabel: a.date,
    readTime: a.readTime,
    title: a.title,
    excerpt: a.excerpt,
    body: [...a.body],
    coverImageUrl: a.image,
    coverAlt: a.imageAlt,
    seoTitle: a.title,
    seoDescription: a.excerpt,
    seoOgImage: a.image,
    status: "published",
  })
);

export const DEMO_SITE_SETTINGS: CmsSiteSettings = {
  legalName: SITE_INFO.legalName,
  shortName: SITE_INFO.shortName,
  tagline: SITE_INFO.tagline,
  email: SITE_INFO.email,
  phone: SITE_INFO.phone,
  address: SITE_INFO.location,
  operatingHours: SITE_INFO.operatingHours,
  socials: SITE_INFO.socials.map((s) => ({ label: s.label, href: s.href })),
  seoSiteTitle: "PT Warna Timur Kreasindo (WTK) — Creative Design Studio",
  seoTitleTemplate: "%s — PT Warna Timur Kreasindo (WTK)",
  seoDefaultDescription:
    "PT Warna Timur Kreasindo (WTK) is a creative design studio transforming ideas into compelling visual experiences, brands, and communication.",
  seoDefaultOgImage: "/images/hero-studio.jpg",
  canonicalUrl: "https://[placeholder-wtk-domain].com",
};

export const DEMO_MEDIA_ASSETS: CmsMediaAsset[] = [
  {
    id: "demo-media-1",
    fileName: "hero-studio.jpg",
    storagePath: "demo/hero-studio.jpg",
    publicUrl: "/images/hero-studio.jpg",
    altText: "Minimalist travertine creative studio table with editorial monographs",
    mimeType: "image/jpeg",
    sizeBytes: 342000,
  },
  {
    id: "demo-media-2",
    fileName: "work-01-brand.jpg",
    storagePath: "demo/work-01-brand.jpg",
    publicUrl: "/images/work-01-brand.jpg",
    altText: "Minimalist luxury brand identity stationery on limestone",
    mimeType: "image/jpeg",
    sizeBytes: 298000,
  },
  {
    id: "demo-media-3",
    fileName: "work-02-editorial.jpg",
    storagePath: "demo/work-02-editorial.jpg",
    publicUrl: "/images/work-02-editorial.jpg",
    altText: "Open architectural monograph on matte charcoal plinth",
    mimeType: "image/jpeg",
    sizeBytes: 265000,
  },
  {
    id: "demo-media-4",
    fileName: "work-03-campaign.jpg",
    storagePath: "demo/work-03-campaign.jpg",
    publicUrl: "/images/work-03-campaign.jpg",
    altText: "Sculptural amber glass vessels and raw travertine blocks",
    mimeType: "image/jpeg",
    sizeBytes: 281000,
  },
  {
    id: "demo-media-5",
    fileName: "work-04-spatial.jpg",
    storagePath: "demo/work-04-spatial.jpg",
    publicUrl: "/images/work-04-spatial.jpg",
    altText: "Minimalist contemporary art gallery with skylight beam",
    mimeType: "image/jpeg",
    sizeBytes: 312000,
  },
  {
    id: "demo-media-6",
    fileName: "work-05-videography.jpg",
    storagePath: "demo/work-05-videography.jpg",
    publicUrl: "/images/work-05-videography.jpg",
    altText: "Minimalist film production studio set with cinema camera",
    mimeType: "image/jpeg",
    sizeBytes: 294000,
  },
  {
    id: "demo-media-7",
    fileName: "work-06-illustration.jpg",
    storagePath: "demo/work-06-illustration.jpg",
    publicUrl: "/images/work-06-illustration.jpg",
    altText: "Framed geometric fine-art illustration print on travertine plinth",
    mimeType: "image/jpeg",
    sizeBytes: 277000,
  },
  {
    id: "demo-media-8",
    fileName: "studio-about.jpg",
    storagePath: "demo/studio-about.jpg",
    publicUrl: "/images/studio-about.jpg",
    altText: "Sunlit modern creative studio interior",
    mimeType: "image/jpeg",
    sizeBytes: 305000,
  },
];

export const DEMO_INQUIRIES: CmsInquiry[] = [
  {
    id: "demo-inquiry-1",
    fullName: "DEMO — Sample Corporate Lead",
    email: "lead@[demo-example].com",
    company: "DEMO Enterprise Group",
    services: ["Brand Identity", "Graphic Design"],
    projectBrief:
      "DEMO inquiry preview showing how incoming corporate briefs appear in the WTK Admin Dashboard once Supabase is connected.",
    status: "new",
    createdAt: "2026-12-05T04:00:00.000Z",
  },
];
