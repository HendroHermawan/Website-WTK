import type { CmsProject } from "./types";

export type WorkPillarKey =
  | "all"
  | "brand-identity"
  | "content-film"
  | "sustainability-corporate"
  | "spatial-experiential";

export const SPATIAL_SLUGS = new Set<string>([
  "perumda-pasar-pakuan-jaya-environmental-graphics",
  "royal-hotel-bogor-lounge-bar-spatial",
  "vale-base-metals-exhibition-booth-2025",
  "hospitality-wood-brass-sign-system",
  "hm-sampoerna-corporate-ramadan-gathering",
  "erfina-kencana-regency-exhibition-booth",
  "omron-robotics-event-backwall",
  "samdhana-institute-jambore-nusantara",
  "bni-loyalty-golf-tournament",
  "aspgi-golf-superintendent-seminar-identity",
  "pt-yasunli-palm-hill-golf-cart-branding",
  "birdie-exhibition-booth-commercial-photography",
]);

/**
 * Curated per-pillar visual showcase priority so every tab opens with
 * distinct, high-impact flagship projects across different aesthetics & disciplines.
 * Any additional/new CMS projects automatically follow in their CMS sortOrder.
 */
const PILLAR_PRIORITY: Record<WorkPillarKey, readonly string[]> = {
  all: [
    "elti-gramedia-english-curriculum-books",
    "vale-base-metals-exhibition-booth-2025",
    "koni-kota-bogor-indoor-action-film",
    "pt-masmindo-dwi-area-corporate-identity",
    "stm-stg-cultural-heritage-desk-calendar-2027",
    "commercial-product-studio-photography",
    "perumda-pasar-pakuan-jaya-environmental-graphics",
    "bri-sustainability-report-2021",
    "mining-exploration-field-photography",
    "pt-sumbawa-timur-mining-corporate-identity",
    "royal-hotel-bogor-lounge-bar-spatial",
    "birdie-brand-commercial-film",
  ],
  "brand-identity": [
    "pt-masmindo-dwi-area-corporate-identity",
    "pt-sumbawa-timur-mining-corporate-identity",
    "pt-sumbawa-timur-geothermal-corporate-identity",
    "one-six-two-brand-identity-apparel",
    "bni-loyalty-golf-tournament",
    "aspgi-golf-superintendent-seminar-identity",
  ],
  "content-film": [
    "koni-kota-bogor-indoor-action-film",
    "commercial-product-studio-photography",
    "mining-exploration-field-photography",
    "industrial-fabrication-engineering-photography",
    "birdie-brand-commercial-film",
    "pisangnoona-fnb-branding-social-content",
  ],
  "sustainability-corporate": [
    "stm-stg-cultural-heritage-desk-calendar-2027",
    "bri-sustainability-report-2021",
    "elti-gramedia-english-curriculum-books",
    "sumbawa-timur-mining-world-environment-day-2022",
    "pdam-tirta-pakuan-corporate-calendars",
    "bank-indonesia-anugerah-jurnalistik",
  ],
  "spatial-experiential": [
    "perumda-pasar-pakuan-jaya-environmental-graphics",
    "royal-hotel-bogor-lounge-bar-spatial",
    "vale-base-metals-exhibition-booth-2025",
    "hospitality-wood-brass-sign-system",
    "hm-sampoerna-corporate-ramadan-gathering",
    "erfina-kencana-regency-exhibition-booth",
  ],
};

export function matchesWorkPillar(
  project: CmsProject,
  pillar: WorkPillarKey
): boolean {
  if (pillar === "all") return true;

  if (pillar === "brand-identity") {
    return (
      project.category === "Branding & Identity" ||
      project.slug.includes("corporate-identity") ||
      project.slug.includes("brand-identity")
    );
  }

  if (pillar === "content-film") {
    if (project.slug === "birdie-exhibition-booth-commercial-photography") {
      return false;
    }
    return (
      project.category === "Photography" ||
      project.category === "Videography" ||
      Boolean(project.videoUrls && project.videoUrls.length > 0) ||
      project.slug.includes("pisangnoona")
    );
  }

  if (pillar === "sustainability-corporate") {
    if (
      project.slug === "one-six-two-brand-identity-apparel" ||
      project.slug === "pisangnoona-fnb-branding-social-content" ||
      project.slug === "pt-yasunli-palm-hill-golf-cart-branding" ||
      project.slug === "perumda-pasar-pakuan-jaya-environmental-graphics"
    ) {
      return false;
    }
    return (
      project.category === "Corporate Communication" ||
      project.category === "Editorial & Publication" ||
      project.slug.includes("sustainability") ||
      project.slug.includes("annual") ||
      project.slug.includes("calendar") ||
      project.slug.includes("environment")
    );
  }

  if (pillar === "spatial-experiential") {
    return (
      SPATIAL_SLUGS.has(project.slug) ||
      project.slug.includes("booth") ||
      project.slug.includes("spatial") ||
      project.slug.includes("sign-system") ||
      project.slug.includes("backwall") ||
      project.slug.includes("gathering") ||
      project.slug.includes("jambore") ||
      project.slug.includes("environmental-graphics")
    );
  }

  return true;
}

export function getCuratedProjectsForPillar(
  projects: readonly CmsProject[],
  pillar: WorkPillarKey
): CmsProject[] {
  const filtered = projects.filter((p) => matchesWorkPillar(p, pillar));
  const priority = PILLAR_PRIORITY[pillar] ?? [];
  const rankMap = new Map(priority.map((slug, idx) => [slug, idx]));

  return [...filtered].sort((a, b) => {
    const ra = rankMap.has(a.slug) ? rankMap.get(a.slug)! : 999;
    const rb = rankMap.has(b.slug) ? rankMap.get(b.slug)! : 999;
    if (ra !== rb) return ra - rb;
    return (a.sortOrder ?? 999) - (b.sortOrder ?? 999);
  });
}

export function getPrimaryPillarLabel(project: CmsProject, isId: boolean): string {
  if (
    project.category === "Editorial & Publication" ||
    project.slug.includes("sustainability") ||
    project.slug.includes("calendar") ||
    project.slug.includes("environment") ||
    project.slug.includes("anugerah-jurnalistik")
  ) {
    return isId ? "Keberlanjutan & Korporasi" : "Sustainability & Corporate";
  }
  if (
    project.category === "Videography" ||
    project.slug.includes("photography") ||
    project.slug.includes("pisangnoona")
  ) {
    if (project.slug !== "birdie-exhibition-booth-commercial-photography") {
      return isId ? "Konten & Film" : "Content & Film";
    }
  }
  if (SPATIAL_SLUGS.has(project.slug)) {
    return isId ? "Ruang & Pengalaman" : "Spatial & Experiential";
  }
  if (project.category === "Corporate Communication") {
    return isId ? "Keberlanjutan & Korporasi" : "Sustainability & Corporate";
  }
  return isId ? "Merek & Identitas" : "Brand & Identity";
}
