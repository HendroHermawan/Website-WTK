"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
import type { CaseStudyProject } from "@/data/projects";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeCaseStudyProject } from "@/lib/i18n/project-translations-id";
import { useCmsProjects } from "@/components/cms/CmsLiveProvider";

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      return parsed.pathname.slice(1).split("/")[0] || null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname === "/watch") {
        return parsed.searchParams.get("v");
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/")[2] || null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/")[2] || null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

interface CaseStudyClientProps {
  locale?: Locale;
  project: CaseStudyProject;
  nextProject: CaseStudyProject;
}

export function CaseStudyClient({
  locale = DEFAULT_LOCALE,
  project: initialProject,
  nextProject,
}: CaseStudyClientProps) {
  const dict = getDictionary(locale);
  const cmsProjects = useCmsProjects();
  const cmsMatch = cmsProjects.find((p) => p.slug === initialProject.slug);

  const rawProject: CaseStudyProject = cmsMatch
    ? {
        ...initialProject,
        title: cmsMatch.title || initialProject.title,
        client: cmsMatch.clientName || initialProject.client,
        year: cmsMatch.year || initialProject.year,
        category: cmsMatch.category || initialProject.category,
        summary: cmsMatch.summary || initialProject.summary,
        overview: cmsMatch.overview || initialProject.overview,
        sector: cmsMatch.sector || initialProject.sector,
        coverImage: cmsMatch.coverImageUrl || initialProject.coverImage,
        gallery:
          cmsMatch.gallery && cmsMatch.gallery.length > 0
            ? cmsMatch.gallery
            : initialProject.gallery,
      }
    : initialProject;
  const project = localizeCaseStudyProject(rawProject, locale);
  const localizedNextProject = localizeCaseStudyProject(nextProject, locale);

  const videoUrls = cmsMatch?.videoUrls ?? [];
  const normalizedCover = (project.coverImage || "").trim();
  const seenSrcs = new Set<string>(normalizedCover ? [normalizedCover] : []);
  const galleryFrames = (project.gallery ?? []).filter((frame) => {
    const src = (frame.src || "").trim();
    if (!src || seenSrcs.has(src)) return false;
    seenSrcs.add(src);
    return true;
  });
  const categoryLabel = dict.workPage.categoryLabels[project.category];
  const nextCategoryLabel = dict.workPage.categoryLabels[nextProject.category];

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <article>
          {/* 01 — PROJECT OVERVIEW & HERO (DARK OBSIDIAN BAND MATCHING HOMEPAGE) */}
          <header className="bg-[#0A0A09] pt-[112px] pb-16 text-white md:pt-[136px] md:pb-24">
            <Container>
              {/* Breadcrumb & DEMO Status */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5"
              >
                <Link
                  href={`/${locale}/work`}
                  className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/70 transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>{dict.caseStudy.backToWorks}</span>
                </Link>

                <div className="flex items-center gap-3">
                  <span className="text-meta text-white/55">
                    {dict.caseStudy.caseStudyLabel} {project.index}
                  </span>
                  {project.isDemo ? (
                    <span className="border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                      {dict.caseStudy.demoDataBadge}
                    </span>
                  ) : null}
                </div>
              </motion.div>

              {/* Title & Executive Overview */}
              <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.04 }}
                    className="inline-flex rounded-full bg-accent px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111110]"
                  >
                    {categoryLabel} — {project.year}
                  </motion.p>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mt-4 text-display-l text-white"
                  >
                    {project.title}
                  </motion.h1>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.14 }}
                  className="lg:col-span-4"
                >
                  <p className="text-base leading-relaxed text-white/75">
                    {project.overview}
                  </p>
                </motion.div>
              </div>

              {/* Project Metadata Bar */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="mt-12 grid grid-cols-2 gap-6 border-y border-white/12 py-6 md:grid-cols-4"
              >
                <div>
                  <p className="text-meta text-white/50">
                    {dict.caseStudy.clientLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {project.client}
                  </p>
                </div>
                <div>
                  <p className="text-meta text-white/50">
                    {dict.caseStudy.categoryLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {categoryLabel}
                  </p>
                </div>
                <div>
                  <p className="text-meta text-white/50">
                    {dict.caseStudy.sectorLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {project.sector}
                  </p>
                </div>
                <div>
                  <p className="text-meta text-white/50">
                    {dict.caseStudy.yearLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {project.year}
                  </p>
                </div>
              </motion.div>

              {/* Hero Media — Exact 16:9 Uncropped Framing matching 1600x900 Portfolio Standard */}
              <figure className="mt-10 md:mt-14">
                <SubtleParallax
                  offset={12}
                  className="aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#141413] shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
                >
                  <EditorialImage
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    priority
                    immediate
                    delay={0.2}
                    sizes="(max-width: 768px) 100vw, 1344px"
                    containerClassName="h-full w-full"
                    imageClassName="object-contain bg-[#141413]"
                  />
                </SubtleParallax>
              </figure>
            </Container>
          </header>

          {/* 05B — YOUTUBE VIDEO SHOWREEL & FILM SAMPLES */}
          {videoUrls.length > 0 ? (
            <section className="border-t border-border bg-dark-bg py-16 text-dark-ink md:py-24">
              <Container>
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-dark-border pb-6">
                    <div>
                      <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                        <Film className="h-3.5 w-3.5" />
                        <span>
                          {locale === "id"
                            ? "SHOWREEL VIDEO & SAMPEL FILM"
                            : "VIDEO SHOWREEL & FILM SAMPLES"}
                        </span>
                      </p>
                      <h2 className="mt-3 text-editorial-h2 text-dark-ink">
                        {locale === "id"
                          ? "Contoh Video & Produksi Film"
                          : "Featured Video & Film Reel"}
                      </h2>
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-dark-muted">
                      {String(videoUrls.length).padStart(2, "0")}{" "}
                      {videoUrls.length > 1 ? "VIDEOS" : "VIDEO"}
                    </p>
                  </div>
                </Reveal>

                <div
                  className={`mt-10 grid grid-cols-1 gap-8 ${
                    videoUrls.length > 1 ? "lg:grid-cols-2" : ""
                  }`}
                >
                  {videoUrls.map((url, idx) => {
                    const ytId = extractYouTubeId(url);
                    return (
                      <div
                        key={`${url}-${idx}`}
                        className="overflow-hidden rounded-[24px] border border-dark-border bg-dark-surface"
                      >
                        {ytId ? (
                          <div className="relative aspect-video w-full bg-black">
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0`}
                              title={`${project.title} — Video ${idx + 1}`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="h-full w-full border-0"
                            />
                          </div>
                        ) : null}
                        <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-dark-muted">
                            VIDEO {String(idx + 1).padStart(2, "0")}
                          </span>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                          >
                            <span>
                              {locale === "id"
                                ? "Tonton di YouTube"
                                : "Watch on YouTube"}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Container>
            </section>
          ) : null}

          {/* 06 — GALLERY (WARM STONE BAND WITH BALANCED ZERO-CROP 16:9 CARDS) */}
          <section
            className={
              galleryFrames.length > 0
                ? "theme-stone bg-bg py-16 text-ink md:py-24"
                : "theme-stone bg-bg py-10 text-ink md:py-14"
            }
          >
            <Container>
              {galleryFrames.length > 0 ? (
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                  {galleryFrames.map((frame, idx) => {
                    const isExplicitFull = frame.layout === "full";
                    const isLastItem = idx === galleryFrames.length - 1;
                    // Count how many non-full items precede this item since the last full item
                    let nonFullRun = 0;
                    for (let i = idx - 1; i >= 0; i--) {
                      if (galleryFrames[i].layout === "full") break;
                      nonFullRun++;
                    }
                    // Promote lone trailing card (odd position at end of row) to full width so there is NEVER an empty hole!
                    const isFullRow =
                      isExplicitFull ||
                      galleryFrames.length === 1 ||
                      (isLastItem && nonFullRun % 2 === 0);

                    const spanClass = isFullRow
                      ? "lg:col-span-12"
                      : "lg:col-span-6";

                    return (
                      <Reveal
                        key={frame.src + idx}
                        delay={idx * 0.05}
                        className={spanClass}
                      >
                        <figure className="overflow-hidden rounded-[24px] border border-border/80 bg-surface-elevated p-3 shadow-[0_14px_40px_-24px_rgba(17,17,16,0.16)] sm:p-4">
                          <EditorialImage
                            src={frame.src}
                            alt={frame.alt}
                            fill
                            sizes={
                              isFullRow
                                ? "(max-width: 1024px) 100vw, 1320px"
                                : "(max-width: 1024px) 100vw, 640px"
                            }
                            containerClassName="aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#ECEAE4]"
                            imageClassName="object-contain"
                          />
                          {frame.caption ? (
                            <figcaption className="mt-3 px-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                              {frame.caption}
                            </figcaption>
                          ) : null}
                        </figure>
                      </Reveal>
                    );
                  })}
                </div>
              ) : null}

              {/* Project Inquiry Bar */}
              <Reveal>
                <div
                  className={`${
                    galleryFrames.length > 0 ? "mt-20" : "mt-4"
                  } flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center`}
                >
                  <div>
                    <p className="text-meta text-ink-muted">
                      {dict.caseStudy.interestedEyebrow}
                    </p>
                    <p className="mt-2 text-lg font-medium text-ink">
                      {dict.caseStudy.interestedCopyPrefix}{" "}
                      {categoryLabel.toLowerCase()}.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openInquiry()}
                    className="group inline-flex shrink-0 items-center gap-2 border border-ink bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-all duration-200 hover:bg-transparent hover:text-ink active:scale-[0.98]"
                  >
                    <span>{dict.caseStudy.similarProjectBtn}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </Reveal>
            </Container>
          </section>

          {/* NEXT PROJECT NAVIGATOR (Dark Editorial Band) */}
          <section className="bg-dark-bg py-20 text-dark-ink md:py-28">
            <Container>
              <Link
                href={`/${locale}/work/${nextProject.slug}`}
                data-cursor="Next"
                className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <p className="text-meta text-dark-muted">
                    {dict.caseStudy.nextLabel} — {nextProject.index} /{" "}
                    {nextCategoryLabel}
                  </p>
                  <h2 className="mt-4 text-display-l text-dark-ink transition-colors group-hover:text-dark-muted">
                    {localizedNextProject.title}
                  </h2>
                  <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-dark-ink">
                    <span>{dict.caseStudy.exploreNext}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <EditorialImage
                    src={nextProject.coverImage}
                    alt={nextProject.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    containerClassName="aspect-[16/10] w-full rounded-[24px] bg-dark-surface"
                    imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                </div>
              </Link>
            </Container>
          </section>
        </article>
      )}
    </PageShell>
  );
}
