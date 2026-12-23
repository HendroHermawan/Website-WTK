import { PROJECTS, VERIFIED_CLIENTS } from "@/data/projects";
import {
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

export const DEMO_SERVICES: CmsService[] = [
  {
    id: "wtk-service-01",
    indexCode: "01",
    sortOrder: 1,
    title: "Brand Identity & Creative Design",
    summary:
      "We build distinctive brand identities and visual systems through strategic creative thinking, art direction, and cohesive graphic design—from logos and brand guidelines to packaging, merchandise, and creative campaigns.",
    deliverables: [
      "Creative Concept Development & Art Direction",
      "Brand Identity & Logo Design",
      "Brand Guidelines & Visual Design Systems",
      "Corporate Graphic & Marketing Collateral",
      "Packaging, Uniform & Merchandise Design",
      "Visual Storytelling & Campaign Key Visuals",
      "Editorial & Infographic Design",
      "Creative Consultation & Production Direction",
    ],
    images: [
      "/images/wtk/services/service-04-real-v2.jpg",
      "/images/wtk/services/service-01-real-v2.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-02",
    indexCode: "02",
    sortOrder: 2,
    title: "Photography, Film & Commercial Production",
    summary:
      "We capture brand stories through commercial photography, corporate films, and high-impact advertising productions—combining strategic messaging, cinematography, motion graphics, and post-production finishing.",
    deliverables: [
      "Corporate, Industrial & Commercial Photography",
      "Company Profile & Brand Films",
      "TV Commercials & Digital Video Ads",
      "Documentary & Storytelling Films",
      "Product & Lifestyle Commercial Shoots",
      "Event Photography & Videography",
      "Motion Graphics, Animation & Aerial Drone",
      "Video Editing, Color Grading & Sound Finishing",
    ],
    images: [
      "/images/wtk/services/service-05-real-v2.jpg",
      "/images/wtk/services/service-02-real-v2.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-03",
    indexCode: "03",
    sortOrder: 3,
    title: "Corporate Communication & Digital Content",
    summary:
      "We translate institutional vision and brand narratives into clear corporate publications and engaging digital content—spanning sustainability reports, social media systems, and multi-platform campaigns.",
    deliverables: [
      "Annual Report & Sustainability Report (ESG/CSR)",
      "Company Profile & Executive Presentations",
      "Corporate Publications, Magazines & Calendars",
      "Digital Content Strategy & Content Planning",
      "Social Media Visual Systems & Management",
      "Reels, Shorts & Platform-Ready Motion Content",
      "Copywriting & Creative Messaging",
      "Industrial & Corporate Operational Documentation",
    ],
    images: [
      "/images/wtk/services/service-08-real-v2.jpg",
      "/images/wtk/services/service-03-real-v2.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-04",
    indexCode: "04",
    sortOrder: 4,
    title: "Event, Exhibition & Spatial Design",
    summary:
      "We design and execute memorable physical brand experiences—combining end-to-end event management, custom exhibition booth fabrication, spatial interiors, and architectural wayfinding signage.",
    deliverables: [
      "Event Concept, Creative Direction & Management",
      "Custom Exhibition Booth Design & Fabrication",
      "3D Spatial Visualization & Architectural Rendering",
      "Stage, Backdrop & Venue Environmental Design",
      "Interior, Lounge & Brand Activation Zones",
      "Signage, Wayfinding & Environmental Graphics",
      "Audio Visual, Multimedia & Technical Production",
      "On-Site Coordination, Installation & Documentation",
    ],
    images: [
      "/images/wtk/services/service-07-real-v2.jpg",
      "/images/wtk/services/service-06-real-v2.jpg",
    ],
    status: "published",
  },
];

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
  heroEyebrow: "STRATEGIC CREATIVE AGENCY",
  heroHeadlineLine1: "TURNING CREATIVE IDEAS",
  heroHeadlineLine2: "INTO MEANINGFUL IMPACT.",
  heroSubheadline:
    "We partner with brands, corporations, and organizations to transform strategic vision into compelling stories, identities, and tangible experiences.",
  heroImageUrl: "/api/uploads/1797168230837-dsc04037.jpeg",
  heroMedia: [
    {
      url: "/api/uploads/1797168230837-dsc04037.jpeg",
      type: "image",
      alt: "PT Warna Timur Kreasindo Hero Visual",
    },
  ],
  studioHeadlineLine1: "A CREATIVE SPACE",
  studioHeadlineLine2: "FOR BOLD IDEAS.",
  studioLead:
    "PT Warna Timur Kreasindo (WTK) is a strategic creative agency uniting business clarity, brand architecture, cinematic production, and spatial craft.",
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
  seoSiteTitle: "PT Warna Timur Kreasindo (WTK) — Strategic Creative Agency",
  seoTitleTemplate: "%s — PT Warna Timur Kreasindo (WTK)",
  seoDefaultDescription:
    "PT Warna Timur Kreasindo (WTK) is a strategic creative agency transforming strategic vision into compelling stories, identities, and tangible experiences.",
  seoDefaultOgImage: "/api/uploads/1797168230837-dsc04037.jpeg",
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
