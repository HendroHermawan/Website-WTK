import { PROJECTS, VERIFIED_CLIENTS } from "@/data/projects";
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
  CmsHomepageContent,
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
  isDemo: p.isDemo,
  seoTitle: `${p.title} (${p.category})`,
  seoDescription: p.summary,
  seoOgImage: p.coverImage,
  status: "published",
}));

const SERVICE_DEFAULT_IMAGES: Record<string, string[]> = {
  "01": [
    "/images/wtk/portfolio/bni-backdrop.jpg",
    "/images/wtk/portfolio/bni-golf-1.jpg",
    "/images/wtk/portfolio/bni-golf-2.jpg",
  ],
  "02": [
    "/images/wtk/portfolio/graphic-corp-id.jpg",
    "/images/wtk/portfolio/graphic-brochure-front.jpg",
    "/images/wtk/portfolio/graphic-brochure-inside.jpg",
  ],
  "03": [
    "/images/wtk/portfolio/industrial-1.jpg",
    "/images/wtk/portfolio/industrial-2.jpg",
    "/images/wtk/portfolio/industrial-3.jpg",
  ],
  "04": [
    "/images/wtk/portfolio/event-01.jpg",
    "/images/wtk/portfolio/event-02.jpg",
    "/images/wtk/portfolio/event-03.jpg",
  ],
  "05": [
    "/images/wtk/portfolio/buma-booth-1.jpg",
    "/images/wtk/portfolio/buma-backdrop.jpg",
    "/images/wtk/portfolio/buma-fleet.jpg",
  ],
  "06": [
    "/images/wtk/portfolio/event-melodi-1.jpg",
    "/images/wtk/portfolio/event-melodi-2.jpg",
    "/images/wtk/portfolio/event-anc-1.jpg",
  ],
};

export const DEMO_SERVICES: CmsService[] = SERVICES_LIST.map((s, idx) => ({
  id: `demo-service-${idx + 1}`,
  indexCode: s.index,
  sortOrder: idx + 1,
  title: s.title,
  summary: s.summary,
  deliverables: [...s.deliverables],
  images: SERVICE_DEFAULT_IMAGES[s.index] ?? ["/images/wtk/portfolio/bni-backdrop.jpg"],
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

export const DEFAULT_HOMEPAGE_CONTENT: CmsHomepageContent = {
  heroEyebrow: "PT WARNA TIMUR KREASINDO — CREATIVE INNOVATION SPACE",
  heroHeadlineLine1: "CREATIVE IDEAS.",
  heroHeadlineLine2: "MEANINGFUL IMPACT.",
  heroSubheadline:
    "We transform ideas into meaningful visual experiences through strategy, design, photography, film and creative innovation.",
  heroImageUrl: "/images/hero-editorial-wtk.jpg",
  heroMedia: [
    {
      url: "/images/hero-editorial-wtk.jpg",
      type: "image",
      alt: "PT Warna Timur Kreasindo Hero Visual",
    },
  ],
  studioHeadlineLine1: "A CREATIVE SPACE",
  studioHeadlineLine2: "FOR BOLD IDEAS.",
  studioLead:
    "PT Warna Timur Kreasindo (WTK) is a multidisciplinary creative innovation space uniting strategic rigor with contemporary visual storytelling.",
  studioBody:
    "We partner with corporate teams, institutions, and growing businesses to shape enduring brand identities, editorial systems, photography, films, and campaigns.",
  studioImageUrl: "/images/studio-sculptural-wtk.jpg",
  studioPageImageUrl: "/images/studio-about.jpg",
  studioPhilosophyHeading:
    "Where strategic clarity meets expressive art direction.",
  ctaHeadlineTop: "HAVE A GOOD IDEA?",
  ctaHeadlineHighlight: "LET'S MAKE IT HAPPEN.",
  ctaSubcopy:
    "Partner with WTK to shape your next brand identity, campaign, film, or visual communication initiative.",
  ctaImageUrl: "/images/cta-dark-sculpture.jpg",
  clients: VERIFIED_CLIENTS.map((c) => ({ name: c.name, logo: c.logo })),
};

export const DEMO_SITE_SETTINGS: CmsSiteSettings = {
  legalName: SITE_INFO.legalName,
  shortName: SITE_INFO.shortName,
  tagline: SITE_INFO.tagline,
  email: SITE_INFO.email,
  phone: SITE_INFO.phone,
  address: SITE_INFO.location,
  operatingHours: SITE_INFO.operatingHours,
  socials: SITE_INFO.socials.map((s) => ({ label: s.label, href: s.href })),
  seoSiteTitle: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
  seoTitleTemplate: "%s — PT Warna Timur Kreasindo (WTK)",
  seoDefaultDescription:
    "PT Warna Timur Kreasindo (WTK) is a creative innovation space transforming ideas into compelling visual experiences, brands, and communication.",
  seoDefaultOgImage: "/images/hero-editorial-wtk.jpg",
  canonicalUrl: "https://[placeholder-wtk-domain].com",
  homepage: DEFAULT_HOMEPAGE_CONTENT,
};

export const DEMO_MEDIA_ASSETS: CmsMediaAsset[] = [
  {
    id: "wtk-media-logo",
    fileName: "wtk-logo-fc.png",
    storagePath: "wtk/logo/wtk-logo-fc.png",
    publicUrl: "/images/wtk/logo/wtk-logo-fc.png",
    altText: "Official PT Warna Timur Kreasindo (WTK) Full Color Logo",
    mimeType: "image/png",
    sizeBytes: 176498,
  },
  {
    id: "wtk-media-1",
    fileName: "bni-backdrop.jpg",
    storagePath: "wtk/portfolio/bni-backdrop.jpg",
    publicUrl: "/images/wtk/portfolio/bni-backdrop.jpg",
    altText: "BNI Asset Management Loyalty Program & Golf Tournament backdrop",
    mimeType: "image/jpeg",
    sizeBytes: 965484,
  },
  {
    id: "wtk-media-2",
    fileName: "buma-booth-1.jpg",
    storagePath: "wtk/portfolio/buma-booth-1.jpg",
    publicUrl: "/images/wtk/portfolio/buma-booth-1.jpg",
    altText: "BUMA corporate exhibition booth design",
    mimeType: "image/jpeg",
    sizeBytes: 752727,
  },
  {
    id: "wtk-media-3",
    fileName: "industrial-1.jpg",
    storagePath: "wtk/portfolio/industrial-1.jpg",
    publicUrl: "/images/wtk/portfolio/industrial-1.jpg",
    altText: "Industrial engineering & fabrication photography by WTK",
    mimeType: "image/jpeg",
    sizeBytes: 2157961,
  },
  {
    id: "wtk-media-4",
    fileName: "graphic-corp-id.jpg",
    storagePath: "wtk/portfolio/graphic-corp-id.jpg",
    publicUrl: "/images/wtk/portfolio/graphic-corp-id.jpg",
    altText: "Corporate identity design collateral by WTK",
    mimeType: "image/jpeg",
    sizeBytes: 3412262,
  },
  {
    id: "wtk-media-5",
    fileName: "event-melodi-1.jpg",
    storagePath: "wtk/portfolio/event-melodi-1.jpg",
    publicUrl: "/images/wtk/portfolio/event-melodi-1.jpg",
    altText: "Melodi untuk Bumi digital event campaign artwork",
    mimeType: "image/jpeg",
    sizeBytes: 394778,
  },
  {
    id: "wtk-media-6",
    fileName: "event-01.jpg",
    storagePath: "wtk/portfolio/event-01.jpg",
    publicUrl: "/images/wtk/portfolio/event-01.jpg",
    altText: "WTK corporate film and live event production showcase",
    mimeType: "image/jpeg",
    sizeBytes: 469853,
  },
  {
    id: "wtk-media-7",
    fileName: "hero-editorial-wtk.jpg",
    storagePath: "wtk/hero-editorial-wtk.jpg",
    publicUrl: "/images/hero-editorial-wtk.jpg",
    altText: "WTK editorial hero art direction",
    mimeType: "image/jpeg",
    sizeBytes: 342000,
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
