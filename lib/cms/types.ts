import type { ProjectCategory, GalleryFrame } from "@/data/projects";

export type PublishStatus = "draft" | "published";

export interface CmsProject {
  id: string;
  slug: string;
  indexCode: string;
  sortOrder: number;
  title: string;
  clientName: string;
  sector: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  overview: string;
  backgroundChallenge: string[];
  creativeStrategy: {
    headline: string;
    points: string[];
  };
  visualExploration: {
    summary: string;
    pillars: { label: string; detail: string }[];
    images: { src: string; alt: string; caption: string }[];
  };
  finalOutcome: {
    summary: string;
    highlights: { label: string; value: string }[];
  };
  deliverables: string[];
  coverImageUrl: string;
  coverAlt: string;
  aspect: "16/10" | "4/5";
  gallery: GalleryFrame[];
  videoUrls?: string[];
  featured: boolean;
  isDemo: boolean;
  seoTitle: string;
  seoDescription: string;
  seoOgImage: string;
  status: PublishStatus;
  updatedAt?: string;
}

export interface CmsService {
  id: string;
  indexCode: string;
  sortOrder: number;
  title: string;
  summary: string;
  deliverables: string[];
  images?: string[];
  status: PublishStatus;
  updatedAt?: string;
}

export interface CmsJournalArticle {
  id: string;
  slug: string;
  indexCode: string;
  category: string;
  publishedLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  coverImageUrl: string;
  coverAlt: string;
  seoTitle: string;
  seoDescription: string;
  seoOgImage: string;
  status: PublishStatus;
  updatedAt?: string;
}

export interface CmsClientLogo {
  name: string;
  logo: string;
  scale?: number; // 0.5..2.2 (default 1.0 = 100%)
}

export interface CmsHeroMediaItem {
  url: string;
  type: "image" | "video";
  alt?: string;
}

export interface CmsShowreelVideo {
  title: string;
  client?: string;
  url: string;
}

export interface CmsProcessStep {
  index: string;
  phase: string;
  title: string;
  description: string;
}

export interface CmsFaqItem {
  tagId: string;
  tagEn: string;
  qId: string;
  qEn: string;
  aId: string;
  aEn: string;
}

export interface CmsTeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio1Id: string;
  bio2Id: string;
  bio1En: string;
  bio2En: string;
}

export interface CmsHomepageContent {
  heroEyebrow: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroSubheadline: string;
  heroHeadlineLine1Id?: string;
  heroHeadlineLine2Id?: string;
  heroSubheadlineId?: string;
  heroImageUrl: string;
  heroMedia?: CmsHeroMediaItem[];
  studioHeadlineLine1: string;
  studioHeadlineLine2: string;
  studioLead: string;
  studioBody: string;
  studioImageUrl: string;
  studioPageImageUrl?: string;
  studioPhilosophyHeading?: string;
  philosophyHeadlineId?: string;
  philosophyBodyId?: string;
  philosophyHeadlineEn?: string;
  philosophyBodyEn?: string;
  studioPrinciples?: { label: string; value: string }[];
  faqItems?: CmsFaqItem[];
  founderName?: string;
  founderRole?: string;
  founderImageUrl?: string;
  founderBio1Id?: string;
  founderBio2Id?: string;
  founderBio1En?: string;
  founderBio2En?: string;
  teamMembers?: CmsTeamMember[];
  servicesHeadline?: string;
  servicesDescription?: string;
  processHeadline?: string;
  processDescription?: string;
  processSteps?: CmsProcessStep[];
  showreelHeadline?: string;
  showreelDescription?: string;
  contactHeadline?: string;
  footerDescription?: string;
  ctaHeadlineTop: string;
  ctaHeadlineHighlight: string;
  ctaSubcopy: string;
  ctaImageUrl: string;
  clients?: CmsClientLogo[];
  showreelVideos?: CmsShowreelVideo[];
}

export interface CmsSiteSettings {
  legalName: string;
  shortName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  operatingHours: string;
  socials: { label: string; href: string }[];
  seoSiteTitle: string;
  seoTitleTemplate: string;
  seoDefaultDescription: string;
  seoDefaultOgImage: string;
  canonicalUrl: string;
  homepage?: CmsHomepageContent;
  updatedAt?: string;
}

export interface CmsMediaAsset {
  id: string;
  fileName: string;
  storagePath: string;
  publicUrl: string;
  altText: string;
  mimeType: string;
  sizeBytes: number;
  createdAt?: string;
}

export interface CmsInquiry {
  id: string;
  fullName: string;
  email: string;
  company: string;
  services: string[];
  projectBrief: string;
  status: "new" | "reviewed" | "archived";
  createdAt?: string;
}
