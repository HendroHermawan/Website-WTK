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
      "Brand identity systems, creative direction, graphic design, packaging, and visual storytelling.",
    subtitleId:
      "Sistem identitas merek, arahan kreatif, desain grafis, kemasan, dan visual storytelling.",
    serviceCodes: ["01"],
  },
  {
    id: "production-media",
    code: "PILLAR 02",
    codeId: "PILAR 02",
    title: "Production & Media",
    titleId: "Produksi & Media",
    subtitle:
      "Commercial photography, corporate films, TVC & digital ads, motion graphics, and post-production.",
    subtitleId:
      "Fotografi komersial, film korporasi, iklan TVC & digital, motion graphics, dan pascaproduksi.",
    serviceCodes: ["02"],
  },
  {
    id: "digital-communication",
    code: "PILLAR 03",
    codeId: "PILAR 03",
    title: "Digital & Communication",
    titleId: "Digital & Komunikasi",
    subtitle:
      "Sustainability & annual reports, corporate publications, social media systems, and digital campaigns.",
    subtitleId:
      "Laporan keberlanjutan & tahunan, publikasi korporasi, sistem media sosial, dan kampanye digital.",
    serviceCodes: ["03"],
  },
  {
    id: "events-experiences",
    code: "PILLAR 04",
    codeId: "PILAR 04",
    title: "Events & Experiences",
    titleId: "Acara & Pengalaman Ruang",
    subtitle:
      "End-to-end event production, custom exhibition booths, hospitality interiors, and architectural signage.",
    subtitleId:
      "Produksi acara menyeluruh, booth pameran kustom, interior hospitality, dan signage arsitektural.",
    serviceCodes: ["04"],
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

const EVENT_SPATIAL_SLUGS = new Set([
  "vale-base-metals-exhibition-booth-2025",
  "hm-sampoerna-corporate-ramadan-gathering",
  "bni-loyalty-golf-tournament",
  "aspgi-golf-superintendent-seminar-identity",
  "erfina-kencana-regency-exhibition-booth",
  "royal-hotel-bogor-lounge-bar-spatial",
  "omron-robotics-event-backwall",
  "samdhana-institute-jambore-nusantara",
  "hospitality-wood-brass-sign-system",
  "pt-yasunli-palm-hill-golf-cart-branding",
  "birdie-exhibition-booth-commercial-photography",
]);

export function getRelatedProjectsForService(
  service: CmsService,
  projects: CmsProject[]
): CmsProject[] {
  const code = service.indexCode;
  if (code === "01") {
    const matched = projects.filter(
      (p) =>
        p.category === "Branding & Identity" ||
        p.slug.includes("corporate-identity") ||
        p.slug.includes("brand-identity")
    );
    return matched.length > 0 ? matched : projects.slice(0, 4);
  }
  if (code === "02") {
    const matched = projects.filter(
      (p) =>
        p.category === "Photography" ||
        p.category === "Videography" ||
        (p.videoUrls && p.videoUrls.length > 0) ||
        p.slug.includes("pisangnoona")
    );
    return matched.length > 0 ? matched : projects.slice(0, 2);
  }
  if (code === "03") {
    const matched = projects.filter(
      (p) =>
        p.category === "Corporate Communication" ||
        p.category === "Editorial & Publication" ||
        p.category === "Digital Campaign"
    );
    return matched.length > 0 ? matched : projects.slice(0, 4);
  }
  if (code === "04") {
    const matched = projects.filter((p) => EVENT_SPATIAL_SLUGS.has(p.slug));
    return matched.length > 0 ? matched : projects.slice(0, 4);
  }
  return projects.slice(0, 4);
}

const CANONICAL_SERVICE_SLUGS: Record<string, string> = {
  "01": "brand-identity-creative-design",
  "02": "photography-film-commercial-production",
  "03": "corporate-communication-digital-content",
  "04": "event-exhibition-spatial-design",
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
