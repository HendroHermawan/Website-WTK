import type { ProjectCategory } from "@/data/projects";
import type { CmsProject, CmsService } from "@/lib/cms/types";

export interface ServicePillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  serviceCodes: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "creative-design",
    code: "PILLAR 01",
    title: "Creative & Design",
    subtitle: "Concept development, visual storytelling, and cohesive brand identity systems.",
    serviceCodes: ["01", "04"],
  },
  {
    id: "production-media",
    code: "PILLAR 02",
    title: "Production & Media",
    subtitle: "Commercial photography, cinematography, advertising films, and post-production.",
    serviceCodes: ["02", "05"],
  },
  {
    id: "digital-communication",
    code: "PILLAR 03",
    title: "Digital & Communication",
    subtitle: "Platform-ready digital content, social campaigns, and institutional communication.",
    serviceCodes: ["03", "08"],
  },
  {
    id: "events-experiences",
    code: "PILLAR 04",
    title: "Events & Experiences",
    subtitle: "End-to-end event management, exhibition booths, and distinctive spatial environments.",
    serviceCodes: ["06", "07"],
  },
];

export function getPillarForService(indexCode: string): ServicePillar {
  return (
    SERVICE_PILLARS.find((p) => p.serviceCodes.includes(indexCode)) ??
    SERVICE_PILLARS[0]
  );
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

export function getServiceSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
