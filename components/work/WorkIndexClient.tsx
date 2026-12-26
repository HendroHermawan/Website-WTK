"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeCmsProject } from "@/lib/i18n/project-translations-id";
import { useCmsProjects } from "@/components/cms/CmsLiveProvider";
import type { CmsProject } from "@/lib/cms/types";

interface WorkIndexClientProps {
  locale?: Locale;
}

type WorkPillarId =
  | "all"
  | "brand-identity"
  | "content-film"
  | "sustainability-corporate"
  | "spatial-experiential";

const SPATIAL_SLUGS = new Set([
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

function matchesPillar(project: CmsProject, pillar: WorkPillarId): boolean {
  if (pillar === "all") return true;
  if (pillar === "brand-identity") {
    return (
      project.category === "Branding & Identity" ||
      project.slug.includes("corporate-identity") ||
      project.slug.includes("brand-identity")
    );
  }
  if (pillar === "content-film") {
    return (
      project.category === "Photography" ||
      project.category === "Videography" ||
      Boolean(project.videoUrls && project.videoUrls.length > 0) ||
      project.slug.includes("pisangnoona")
    );
  }
  if (pillar === "sustainability-corporate") {
    return (
      project.category === "Corporate Communication" ||
      project.category === "Editorial & Publication" ||
      project.category === "Digital Campaign" ||
      project.slug.includes("sustainability") ||
      project.slug.includes("calendar")
    );
  }
  if (pillar === "spatial-experiential") {
    return SPATIAL_SLUGS.has(project.slug);
  }
  return true;
}

function getPillarLabel(project: CmsProject, isId: boolean): string {
  if (SPATIAL_SLUGS.has(project.slug)) {
    return isId ? "Ruang & Pengalaman" : "Spatial & Experiential";
  }
  if (
    project.category === "Photography" ||
    project.category === "Videography" ||
    (project.videoUrls && project.videoUrls.length > 0)
  ) {
    return isId ? "Konten & Film" : "Content & Film";
  }
  if (
    project.category === "Corporate Communication" ||
    project.category === "Editorial & Publication" ||
    project.category === "Digital Campaign"
  ) {
    return isId ? "Keberlanjutan & Korporasi" : "Sustainability & Corporate";
  }
  return isId ? "Merek & Identitas" : "Brand & Identity";
}

export function WorkIndexClient({
  locale = DEFAULT_LOCALE,
}: WorkIndexClientProps) {
  const dict = getDictionary(locale);
  const isId = locale === "id";
  const rawProjects = useCmsProjects();
  const projects = useMemo(
    () => rawProjects.map((p) => localizeCmsProject(p, locale)),
    [rawProjects, locale]
  );
  const [activePillar, setActivePillar] = useState<WorkPillarId>("all");

  const pillarTabs: { id: WorkPillarId; label: string }[] = useMemo(
    () => [
      { id: "all", label: isId ? "Semua" : "All" },
      { id: "brand-identity", label: isId ? "Merek & Identitas" : "Brand & Identity" },
      { id: "content-film", label: isId ? "Konten & Film" : "Content & Film" },
      {
        id: "sustainability-corporate",
        label: isId ? "Keberlanjutan & Korporasi" : "Sustainability & Corporate",
      },
      {
        id: "spatial-experiential",
        label: isId ? "Ruang & Pengalaman" : "Spatial & Experiential",
      },
    ],
    [isId]
  );

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesPillar(project, activePillar)),
    [projects, activePillar]
  );

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <>
          {/* Editorial Page Header (Dark Obsidian Band Matching Homepage) */}
          <section className="bg-[#0A0A09] pt-[116px] pb-14 text-white md:pt-[140px] md:pb-16">
            <Container>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5"
              >
                <p className="text-meta text-accent">
                  {isId ? "PORTOFOLIO & STUDI KASUS" : "PORTFOLIO & CASE STUDIES"}
                </p>
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
                  {isId ? "KARYA NYATA WTK" : "REAL CLIENT WORKS"}
                </span>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-display-xl text-white"
                  >
                    {isId ? "KARYA & STUDI KASUS." : "WORKS & CASE STUDIES."}
                  </motion.h1>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="lg:col-span-5"
                >
                  <p className="text-editorial-lead max-w-[44ch] text-white/75">
                    {isId
                      ? "Karya nyata PT Warna Timur Kreasindo dalam membangun identitas merek, film komersial, laporan keberlanjutan, dan ruang pengalaman bagi korporasi serta institusi."
                      : "Real client engagements across brand architecture, commercial film, sustainability reporting, and experiential spaces—solving strategic communication challenges."}
                  </p>
                </motion.div>
              </div>

              {/* 4 Strategic Pillar Filter Bar */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                <div
                  role="tablist"
                  aria-label="Filter projects by strategic pillar"
                  className="flex flex-wrap items-center gap-2"
                >
                  {pillarTabs.map((tab) => {
                    const isActive = activePillar === tab.id;
                    const count = projects.filter((p) =>
                      matchesPillar(p, tab.id)
                    ).length;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePillar(tab.id)}
                        className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors active:scale-[0.98] ${
                          isActive
                            ? "text-[#111110]"
                            : "border border-white/15 bg-white/[0.05] text-white/75 hover:border-accent/60 hover:text-white"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="activeWorkFilter"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute inset-0 rounded-full bg-accent"
                          />
                        ) : null}
                        <span className="relative z-10">{tab.label}</span>
                        <span
                          className={`relative z-10 ${
                            isActive ? "text-[#111110]/75" : "text-white/50"
                          }`}
                        >
                          ({String(count).padStart(2, "0")})
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-meta hidden text-white/55 xl:block">
                  {dict.workPage.showingPrefix}{" "}
                  {String(filteredProjects.length).padStart(2, "0")}{" "}
                  {dict.workPage.ofLabel}{" "}
                  {String(projects.length).padStart(2, "0")}
                </p>
              </div>
            </Container>
          </section>

          {/* Clean Uniform 3-Column Editorial Project Grid (Warm Stone Band Matching Homepage OUR WORK) */}
          <section className="theme-stone bg-bg pt-16 pb-24 text-ink md:pt-20 md:pb-32 lg:pb-40">
            <Container>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {filteredProjects.map((project, idx) => {
                  const hasVideo = Boolean(
                    project.videoUrls && project.videoUrls.length > 0
                  );
                  const servicesPreview = (project.deliverables || [])
                    .slice(0, 3)
                    .join(" • ");

                  return (
                    <Reveal
                      key={project.slug}
                      delay={0.04 * (idx % 3)}
                      className="h-full"
                    >
                      <Link
                        href={`/${locale}/work/${project.slug}`}
                        data-cursor="View"
                        className="group flex h-full flex-col justify-between rounded-[24px] border border-border/80 bg-surface-elevated p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-ink/35 hover:shadow-[0_22px_50px_-28px_rgba(17,17,16,0.22)] focus-visible:outline-none"
                      >
                        <div>
                          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#ECEAE4]">
                            <EditorialImage
                              src={project.coverImageUrl}
                              alt={project.coverAlt || project.title}
                              fill
                              priority={idx < 3}
                              immediate={idx < 3}
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              containerClassName="h-full w-full"
                              imageClassName="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                            />

                            <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />

                            {hasVideo ? (
                              <span className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#171717] shadow-md">
                                <Play className="h-3 w-3 fill-current" />
                                <span>FILM</span>
                              </span>
                            ) : null}

                            <span className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-surface-elevated/95 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink opacity-0 translate-y-2 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                              <span>
                                {isId ? "Baca Studi Kasus" : "Read Case Study"}
                              </span>
                              <ArrowUpRight className="h-3 w-3" />
                            </span>
                          </div>

                          {/* Pillar + Year Row */}
                          <div className="mt-4 flex items-center justify-between border-b border-border/70 px-1 pb-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                            <span className="inline-flex max-w-[78%] items-center truncate rounded-full bg-[#111110] px-2.5 py-0.5 font-semibold text-[#D9FF45]">
                              {getPillarLabel(project, isId)}
                            </span>
                            <span className="shrink-0 font-semibold text-ink-secondary">{project.year}</span>
                          </div>

                          {/* Client, Project Name & Services Rendered */}
                          <div className="mt-3.5 px-1">
                            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                              {project.clientName}
                            </p>
                            <h2 className="mt-1 line-clamp-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-[-0.02em] text-ink transition-all duration-200 group-hover:underline group-hover:decoration-[#D9FF45] group-hover:decoration-[3px] group-hover:underline-offset-4 sm:text-xl">
                              {project.title}
                            </h2>
                            {servicesPreview ? (
                              <p className="mt-2 line-clamp-1 font-mono text-[10px] tracking-[0.02em] text-ink-muted">
                                {servicesPreview}
                              </p>
                            ) : null}
                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                              {project.summary}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-border/60 px-1 pt-3">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                            {isId ? "Baca Studi Kasus" : "Read Case Study"}
                          </span>
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-ink transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-[#171717]">
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </Container>
          </section>

          <ContactCtaSection
            locale={locale}
            onOpenInquiry={() => openInquiry()}
          />
        </>
      )}
    </PageShell>
  );
}
