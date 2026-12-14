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
    title: "Creative & Visual Production",
    summary:
      "We transform ideas into compelling visual experiences through strategic creative thinking, innovative concepts, and professional production. From initial brainstorming to final execution, we create impactful visual content that communicates your brand's message and identity.",
    deliverables: [
      "Creative Concept Development & Art Direction",
      "Visual Storytelling",
      "Creative Campaign Development",
      "Visual Strategy & Identity Direction",
      "Moodboard & Visual References",
      "Production Planning & Execution",
      "Creative Consultation & Direction",
    ],
    images: [
      "/images/wtk/services/service-01-creative-production.jpg",
      "/images/wtk/portfolio/bni-backdrop.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-02",
    indexCode: "02",
    sortOrder: 2,
    title: "Photography & Videography",
    summary:
      "We capture stories, moments, and brand experiences through professional photography and cinematography. Combining technical expertise with creative storytelling, we produce high-quality visual content for corporate, commercial, industrial, and documentary purposes.",
    deliverables: [
      "Corporate & Industrial Photography",
      "Commercial & Product Photography",
      "Corporate Video Production",
      "Company Profile & Brand Videos",
      "Documentary & Storytelling Films",
      "Event Photography & Videography",
      "Aerial & Drone Cinematography",
      "Video Editing, Color Grading & Finishing",
    ],
    images: [
      "/images/wtk/services/service-02-photography-videography.jpg",
      "/images/wtk/portfolio/industrial-1.jpg",
      "/images/wtk/portfolio/industrial-2.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-03",
    indexCode: "03",
    sortOrder: 3,
    title: "Digital Content & Social Media",
    summary:
      "We develop engaging digital content and communication strategies that help brands connect with their audiences. Through creative storytelling and platform-oriented visual content, we strengthen digital presence, audience engagement, and brand consistency.",
    deliverables: [
      "Digital Content Strategy",
      "Social Media Management",
      "Social Media Visual Design",
      "Content Creation & Production",
      "Reels, Shorts & Motion Content",
      "Copywriting & Creative Messaging",
      "Digital Campaign Development",
      "Content Calendar & Planning",
    ],
    images: [
      "/images/wtk/services/service-03-digital-content.jpg",
      "/images/wtk/portfolio/event-melodi-2.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-04",
    indexCode: "04",
    sortOrder: 4,
    title: "Branding & Graphic Design",
    summary:
      "We build distinctive brand identities through thoughtful design and consistent visual communication. From brand development to graphic applications, we create cohesive visual systems that reflect your brand's character, values, and positioning.",
    deliverables: [
      "Brand Identity Development",
      "Logo Design & Visual Identity",
      "Brand Guidelines & Design Systems",
      "Corporate Graphic Design",
      "Marketing & Promotional Materials",
      "Editorial & Publication Design",
      "Infographic & Information Design",
      "Packaging & Merchandise Design",
    ],
    images: [
      "/images/wtk/services/service-04-branding-design.jpg",
      "/images/wtk/portfolio/graphic-corp-id.jpg",
      "/images/wtk/portfolio/graphic-brochure-front.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-05",
    indexCode: "05",
    sortOrder: 5,
    title: "Advertising & Commercial Production",
    summary:
      "We create compelling advertising and commercial productions that bring brand stories to life. By combining creative concepts, strategic messaging, and cinematic execution, we deliver engaging campaigns designed to capture attention and build meaningful brand connections.",
    deliverables: [
      "Advertising Concept & Development",
      "TV Commercial & Digital Ads",
      "Brand Campaign Production",
      "Corporate & Promotional Videos",
      "Product & Service Commercials",
      "Motion Graphics & Animation",
      "Campaign Visual Assets",
      "Post-Production & Final Delivery",
    ],
    images: [
      "/images/wtk/services/service-05-advertising-commercial.jpg",
      "/images/wtk/portfolio/event-01.jpg",
      "/images/wtk/portfolio/event-02.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-06",
    indexCode: "06",
    sortOrder: 6,
    title: "Event Planning & Management",
    summary:
      "We deliver end-to-end event planning and management, combining creative concepts, strategic coordination, and professional execution to create engaging and memorable experiences for brands, businesses, and audiences.",
    deliverables: [
      "Event Concept Development & Creative Direction",
      "Event Planning & Project Management",
      "Event Production & Technical Coordination",
      "Stage, Booth & Venue Design",
      "Audio Visual & Multimedia Production",
      "Talent, Vendor & Crew Management",
      "On-site Event Coordination & Execution",
      "Documentation & Post-Event Reporting",
    ],
    images: [
      "/images/wtk/services/service-06-event-management.jpg",
      "/images/wtk/portfolio/event-melodi-1.jpg",
      "/images/wtk/portfolio/bni-golf-1.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-07",
    indexCode: "07",
    sortOrder: 7,
    title: "Exhibition, Booth & Spatial Design",
    summary:
      "We design and develop engaging physical spaces that communicate brand identity and create meaningful visitor experiences. From creative concepts to production and installation, we transform spaces into functional, interactive, and visually distinctive environments.",
    deliverables: [
      "Exhibition Concept & Design",
      "Custom Booth Design & Fabrication",
      "Interior & Spatial Design",
      "Brand Activation & Display Areas",
      "3D Visualization & Rendering",
      "Signage & Environmental Graphics",
      "Furniture & Display Design",
      "Production, Installation & Dismantling",
    ],
    images: [
      "/images/wtk/services/service-07-exhibition-spatial.jpg",
      "/images/wtk/portfolio/buma-booth-1.jpg",
      "/images/wtk/portfolio/buma-backdrop.jpg",
    ],
    status: "published",
  },
  {
    id: "wtk-service-08",
    indexCode: "08",
    sortOrder: 8,
    title: "Corporate Communication & Documentation",
    summary:
      "We help organizations communicate their vision, activities, and achievements through strategic corporate communication and professional documentation. We translate complex information into clear, engaging, and visually compelling stories that strengthen corporate reputation and stakeholder engagement.",
    deliverables: [
      "Corporate Communication Materials",
      "Company Profile & Corporate Presentation",
      "Annual Report & Sustainability Report Design",
      "ESG & CSR Communication",
      "Corporate Event Documentation",
      "Industrial & Operational Documentation",
      "Internal Communication Materials",
      "Corporate Storytelling & Publications",
    ],
    images: [
      "/images/wtk/services/service-08-corporate-communication.jpg",
      "/images/wtk/portfolio/graphic-brochure-inside.jpg",
      "/images/wtk/portfolio/industrial-3.jpg",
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
