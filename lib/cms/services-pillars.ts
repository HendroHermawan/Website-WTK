import type { ProjectCategory } from "@/data/projects";
import type { CmsProject, CmsService } from "@/lib/cms/types";
import type { Locale } from "@/lib/i18n/config";

export interface ServicePillar {
  id: string;
  code: string;
  codeId: string;
  title: string;
  titleId: string;
  subtitle: string;
  subtitleId: string;
  serviceCodes: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "creative-design",
    code: "PILLAR 01",
    codeId: "PILAR 01",
    title: "Creative & Design",
    titleId: "Kreatif & Desain",
    subtitle:
      "Concept development, visual storytelling, and cohesive brand identity systems.",
    subtitleId:
      "Pengembangan konsep, visual storytelling, dan sistem identitas merek yang kohesif.",
    serviceCodes: ["01", "04"],
  },
  {
    id: "production-media",
    code: "PILLAR 02",
    codeId: "PILAR 02",
    title: "Production & Media",
    titleId: "Produksi & Media",
    subtitle:
      "Commercial photography, cinematography, advertising films, and post-production.",
    subtitleId:
      "Fotografi komersial, sinematografi, film iklan, dan pascaproduksi profesional.",
    serviceCodes: ["02", "05"],
  },
  {
    id: "digital-communication",
    code: "PILLAR 03",
    codeId: "PILAR 03",
    title: "Digital & Communication",
    titleId: "Digital & Komunikasi",
    subtitle:
      "Platform-ready digital content, social campaigns, and institutional communication.",
    subtitleId:
      "Konten digital siap tayang, kampanye media sosial, dan komunikasi institusional.",
    serviceCodes: ["03", "08"],
  },
  {
    id: "events-experiences",
    code: "PILLAR 04",
    codeId: "PILAR 04",
    title: "Events & Experiences",
    titleId: "Acara & Pengalaman Ruang",
    subtitle:
      "End-to-end event management, exhibition booths, and distinctive spatial environments.",
    subtitleId:
      "Manajemen acara menyeluruh, desain booth pameran, dan pengalaman ruang yang berkarakter.",
    serviceCodes: ["06", "07"],
  },
];

export function getPillarForService(indexCode: string): ServicePillar {
  return (
    SERVICE_PILLARS.find((p) => p.serviceCodes.includes(indexCode)) ??
    SERVICE_PILLARS[0]
  );
}

export function getLocalizedPillar(pillar: ServicePillar, locale: Locale) {
  if (locale === "id") {
    return {
      ...pillar,
      code: pillar.codeId,
      title: pillar.titleId,
      subtitle: pillar.subtitleId,
    };
  }
  return pillar;
}

const SERVICE_PORTFOLIO_MAP: Record<string, ProjectCategory[]> = {
  "01": ["Branding & Identity", "Corporate Communication"],
  "02": ["Photography", "Videography"],
  "03": ["Digital Campaign", "Videography"],
  "04": ["Branding & Identity", "Editorial & Publication"],
  "05": ["Videography", "Digital Campaign"],
  "06": ["Branding & Identity", "Digital Campaign", "Videography"],
  "07": ["Corporate Communication", "Branding & Identity"],
  "08": ["Editorial & Publication", "Corporate Communication", "Photography"],
};

export function getRelatedProjectsForService(
  service: CmsService,
  projects: CmsProject[]
): CmsProject[] {
  const mapped = SERVICE_PORTFOLIO_MAP[service.indexCode];
  if (!mapped || mapped.length === 0) return projects.slice(0, 2);
  const matched = projects.filter((p) => mapped.includes(p.category));
  return matched.length > 0 ? matched : projects.slice(0, 2);
}

const CANONICAL_SERVICE_SLUGS: Record<string, string> = {
  "01": "creative-visual-production",
  "02": "photography-videography",
  "03": "digital-content-social-media",
  "04": "branding-graphic-design",
  "05": "advertising-commercial-production",
  "06": "event-planning-management",
  "07": "exhibition-booth-spatial-design",
  "08": "corporate-communication-documentation",
};

export function getServiceSlug(title: string, indexCode?: string): string {
  if (indexCode && CANONICAL_SERVICE_SLUGS[indexCode]) {
    return CANONICAL_SERVICE_SLUGS[indexCode];
  }
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
