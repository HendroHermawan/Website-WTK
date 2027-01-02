import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const publishStatusSchema = z.enum(["draft", "published"]);

export const projectCategorySchema = z.enum([
  "Branding & Identity",
  "Corporate Communication",
  "Photography",
  "Videography",
  "Editorial & Publication",
  "Digital Campaign",
]);

export const projectSchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .max(120)
    .regex(slugRegex, "Slug may only contain lowercase letters, numbers, and hyphens"),
  indexCode: z.string().trim().min(1).max(10).default("01"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  title: z.string().trim().min(2, "Project title is required").max(160),
  clientName: z.string().trim().min(2, "Client name is required").max(120),
  sector: z.string().trim().max(120).default(""),
  category: projectCategorySchema,
  year: z.string().trim().min(1).max(40),
  summary: z.string().trim().min(4, "Summary must be at least 4 characters").max(600),
  overview: z.string().trim().max(1500).default(""),
  backgroundChallenge: z.array(z.string().trim().min(1)).default([]),
  creativeStrategy: z
    .object({
      headline: z.string().trim().max(240).default(""),
      points: z.array(z.string().trim().min(1)).default([]),
    })
    .default({ headline: "", points: [] }),
  visualExploration: z
    .object({
      summary: z.string().trim().max(1000).default(""),
      pillars: z
        .array(
          z.object({
            label: z.string().trim().min(1).max(80),
            detail: z.string().trim().min(1).max(300),
          })
        )
        .default([]),
      images: z
        .array(
          z.object({
            src: z.string().trim().min(1),
            alt: z.string().trim().default(""),
            caption: z.string().trim().default(""),
          })
        )
        .default([]),
    })
    .default({ summary: "", pillars: [], images: [] }),
  finalOutcome: z
    .object({
      summary: z.string().trim().max(1200).default(""),
      highlights: z
        .array(
          z.object({
            label: z.string().trim().min(1).max(80),
            value: z.string().trim().min(1).max(120),
          })
        )
        .default([]),
    })
    .default({ summary: "", highlights: [] }),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  coverImageUrl: z.string().trim().min(1, "Cover image URL is required"),
  coverAlt: z.string().trim().max(240).default(""),
  aspect: z.enum(["16/10", "4/5"]).default("16/10"),
  gallery: z
    .array(
      z.object({
        src: z.string().trim().min(1),
        alt: z.string().trim().default(""),
        caption: z.string().trim().default(""),
        layout: z.enum(["full", "wide", "narrow", "half"]).default("half"),
      })
    )
    .default([]),
  videoUrls: z.array(z.string().trim().min(1)).default([]),
  featured: z.boolean().default(false),
  isDemo: z.boolean().default(false),
  seoTitle: z.string().trim().max(160).default(""),
  seoDescription: z.string().trim().max(320).default(""),
  seoOgImage: z.string().trim().max(500).default(""),
  status: publishStatusSchema.default("draft"),
});

export const serviceSchema = z.object({
  id: z.string().optional(),
  indexCode: z.string().trim().min(1).max(10),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  title: z.string().trim().min(2, "Service title is required").max(120),
  summary: z.string().trim().min(10, "Summary is required").max(800),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  images: z.array(z.string().trim().min(1)).default([]),
  status: publishStatusSchema.default("published"),
});

export const journalArticleSchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(slugRegex, "Slug may only contain lowercase letters, numbers, and hyphens"),
  indexCode: z.string().trim().min(1).max(10).default("01"),
  category: z.string().trim().min(2).max(80),
  publishedLabel: z.string().trim().max(80).default(""),
  readTime: z.string().trim().max(40).default("4 min read"),
  title: z.string().trim().min(4, "Article title is required").max(180),
  excerpt: z.string().trim().min(10).max(500),
  body: z.array(z.string().trim().min(1)).min(1, "Article body requires at least one paragraph"),
  coverImageUrl: z.string().trim().min(1, "Cover image is required"),
  coverAlt: z.string().trim().max(240).default(""),
  seoTitle: z.string().trim().max(160).default(""),
  seoDescription: z.string().trim().max(320).default(""),
  seoOgImage: z.string().trim().max(500).default(""),
  status: publishStatusSchema.default("draft"),
});

export const homepageContentSchema = z.object({
  heroEyebrow: z.string().trim().max(160).default(""),
  heroHeadlineLine1: z.string().trim().min(1).max(120),
  heroHeadlineLine2: z.string().trim().max(120).default(""),
  heroSubheadline: z.string().trim().max(400).default(""),
  heroHeadlineLine1Id: z.string().trim().max(120).optional(),
  heroHeadlineLine2Id: z.string().trim().max(120).optional(),
  heroSubheadlineId: z.string().trim().max(400).optional(),
  heroImageUrl: z.string().trim().min(1),
  heroMedia: z
    .array(
      z.object({
        url: z.string().trim().min(1),
        type: z.enum(["image", "video"]).default("image"),
        alt: z.string().trim().max(240).optional(),
      })
    )
    .optional(),
  studioHeadlineLine1: z.string().trim().min(1).max(120),
  studioHeadlineLine2: z.string().trim().max(120).default(""),
  studioLead: z.string().trim().max(500).default(""),
  studioBody: z.string().trim().max(1000).default(""),
  studioImageUrl: z.string().trim().min(1),
  studioPageImageUrl: z.string().trim().max(500).optional(),
  studioPhilosophyHeading: z.string().trim().max(240).optional(),
  philosophyHeadlineId: z.string().trim().max(400).optional(),
  philosophyBodyId: z.string().trim().max(800).optional(),
  philosophyHeadlineEn: z.string().trim().max(400).optional(),
  philosophyBodyEn: z.string().trim().max(800).optional(),
  studioPrinciples: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(60),
        value: z.string().trim().min(1).max(200),
      })
    )
    .optional(),
  faqItems: z
    .array(
      z.object({
        tagId: z.string().trim().max(80).default(""),
        tagEn: z.string().trim().max(80).default(""),
        qId: z.string().trim().min(1).max(300),
        qEn: z.string().trim().min(1).max(300),
        aId: z.string().trim().min(1).max(1200),
        aEn: z.string().trim().min(1).max(1200),
      })
    )
    .optional(),
  founderName: z.string().trim().max(120).optional(),
  founderRole: z.string().trim().max(120).optional(),
  founderImageUrl: z.string().trim().max(500).optional(),
  founderBio1Id: z.string().trim().max(1200).optional(),
  founderBio2Id: z.string().trim().max(1200).optional(),
  founderBio1En: z.string().trim().max(1200).optional(),
  founderBio2En: z.string().trim().max(1200).optional(),
  teamMembers: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(80),
        name: z.string().trim().min(1).max(120),
        role: z.string().trim().max(160).default(""),
        imageUrl: z.string().trim().min(1),
        bio1Id: z.string().trim().max(1200).default(""),
        bio2Id: z.string().trim().max(1200).default(""),
        bio1En: z.string().trim().max(1200).default(""),
        bio2En: z.string().trim().max(1200).default(""),
      })
    )
    .optional(),
  servicesHeadline: z.string().trim().max(160).optional(),
  servicesDescription: z.string().trim().max(500).optional(),
  processHeadline: z.string().trim().max(160).optional(),
  processDescription: z.string().trim().max(500).optional(),
  processSteps: z
    .array(
      z.object({
        index: z.string().trim().min(1).max(10),
        phase: z.string().trim().min(1).max(60),
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().max(400),
      })
    )
    .optional(),
  showreelHeadline: z.string().trim().max(160).optional(),
  showreelDescription: z.string().trim().max(500).optional(),
  contactHeadline: z.string().trim().max(160).optional(),
  footerDescription: z.string().trim().max(500).optional(),
  ctaHeadlineTop: z.string().trim().min(1).max(120),
  ctaHeadlineHighlight: z.string().trim().max(120).default(""),
  ctaSubcopy: z.string().trim().max(400).default(""),
  ctaImageUrl: z.string().trim().min(1),
  clients: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(120),
        logo: z.string().trim().min(1),
      })
    )
    .optional(),
  showreelVideos: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(160),
        client: z.string().trim().max(120).optional(),
        url: z.string().trim().min(1),
      })
    )
    .optional(),
});

export const siteSettingsSchema = z.object({
  legalName: z.string().trim().min(2).max(160),
  shortName: z.string().trim().min(1).max(30),
  tagline: z.string().trim().max(160),
  email: z.string().trim().min(3).max(160),
  phone: z.string().trim().max(80),
  address: z.string().trim().max(300),
  operatingHours: z.string().trim().max(120),
  socials: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(60),
        href: z.string().trim().min(1).max(300),
      })
    )
    .default([]),
  seoSiteTitle: z.string().trim().min(2).max(160),
  seoTitleTemplate: z.string().trim().min(2).max(160),
  seoDefaultDescription: z.string().trim().min(10).max(320),
  seoDefaultOgImage: z.string().trim().max(500),
  canonicalUrl: z.string().trim().max(300),
  homepage: homepageContentSchema.optional(),
});

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  company: z.string().trim().max(120).optional().default(""),
  services: z.array(z.string().trim().max(80)).max(10).optional().default([]),
  projectBrief: z
    .string()
    .trim()
    .min(2, "Mohon isi pesan singkat proyek Anda")
    .max(3000),
  website: z.string().max(0).optional(), // Honeypot field for spam protection
});

export const ALLOWED_IMAGE_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const ALLOWED_VIDEO_MIMES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
] as const;

export const ALLOWED_MEDIA_MIMES = [
  ...ALLOWED_IMAGE_MIMES,
  ...ALLOWED_VIDEO_MIMES,
] as const;

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
export const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100MB (up to ~60s Full HD video)
