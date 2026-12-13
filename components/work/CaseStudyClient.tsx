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

  const project: CaseStudyProject = cmsMatch
    ? {
        ...initialProject,
        title: cmsMatch.title || initialProject.title,
        client: cmsMatch.clientName || initialProject.client,
        year: cmsMatch.year || initialProject.year,
        category: cmsMatch.category || initialProject.category,
        summary: cmsMatch.summary || initialProject.summary,
        coverImage: cmsMatch.coverImageUrl || initialProject.coverImage,
        gallery:
          cmsMatch.gallery && cmsMatch.gallery.length > 0
            ? cmsMatch.gallery
            : initialProject.gallery,
      }
    : initialProject;

  const videoUrls = cmsMatch?.videoUrls ?? [];
  const categoryLabel = dict.workPage.categoryLabels[project.category];
  const nextCategoryLabel = dict.workPage.categoryLabels[nextProject.category];

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <article>
          {/* 01 — PROJECT OVERVIEW & HERO */}
          <header className="pt-[112px] pb-16 md:pt-[136px] md:pb-24">
            <Container>
              {/* Breadcrumb & DEMO Status */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5"
              >
                <Link
                  href={`/${locale}/services#portfolio`}
                  className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>{dict.caseStudy.backToWorks}</span>
                </Link>

                <div className="flex items-center gap-3">
                  <span className="text-meta text-ink-muted">
                    {dict.caseStudy.caseStudyLabel} {project.index}
                  </span>
                  {project.isDemo ? (
                    <span className="border border-border bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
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
                    className="inline-flex rounded-full bg-accent px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink"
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
                    className="mt-4 text-display-l text-ink"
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
                  <p className="text-base leading-relaxed text-ink-secondary">
                    {project.overview}
                  </p>
                </motion.div>
              </div>

              {/* Project Metadata Bar */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="mt-12 grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-4"
              >
                <div>
                  <p className="text-meta text-ink-muted">
                    {dict.caseStudy.clientLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {project.client}
                  </p>
                </div>
                <div>
                  <p className="text-meta text-ink-muted">
                    {dict.caseStudy.categoryLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {categoryLabel}
                  </p>
                </div>
                <div>
                  <p className="text-meta text-ink-muted">
                    {dict.caseStudy.sectorLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {project.sector}
                  </p>
                </div>
                <div>
                  <p className="text-meta text-ink-muted">
                    {dict.caseStudy.yearLabel}
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {project.year}
                  </p>
                </div>
              </motion.div>

              {/* Hero Media with Subtle Parallax & Reveal */}
              <figure className="mt-10 md:mt-14">
                <SubtleParallax
                  offset={20}
                  className="aspect-[16/10] w-full rounded-[28px] lg:aspect-[21/10]"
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
                  />
                </SubtleParallax>
              </figure>
            </Container>
          </header>

          {/* 02 — BACKGROUND & CHALLENGE */}
          <section className="border-t border-border py-16 md:py-24">
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-meta text-ink-muted">
                      {dict.caseStudy.bgIndex}
                    </p>
                    <h2 className="mt-4 text-editorial-h2 text-ink">
                      {dict.caseStudy.bgHeading}
                    </h2>
                  </div>
                  <div className="space-y-6 lg:col-span-7 lg:col-start-6">
                    {project.backgroundAndChallenge.map((paragraph, index) => (
                      <p
                        key={index}
                        className={
                          index === 0
                            ? "text-editorial-lead text-ink"
                            : "text-base leading-relaxed text-ink-secondary"
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>

          {/* 03 — CREATIVE STRATEGY */}
          <section className="border-t border-border bg-surface/55 py-16 md:py-24">
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-meta text-ink-muted">
                      {dict.caseStudy.strategyIndex}
                    </p>
                    <h2 className="mt-4 text-editorial-h2 text-ink">
                      {project.creativeStrategy.headline}
                    </h2>
                  </div>

                  <div className="lg:col-span-7 lg:col-start-6">
                    <div className="border-t border-border">
                      {project.creativeStrategy.points.map((point, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-12 gap-4 border-b border-border py-5"
                        >
                          <span className="col-span-2 font-mono text-xs text-accent sm:col-span-1">
                            0{idx + 1}
                          </span>
                          <p className="col-span-10 text-base leading-relaxed text-ink sm:col-span-11">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>

          {/* 04 — VISUAL EXPLORATION */}
          <section className="border-t border-border py-16 md:py-24 lg:py-28">
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-meta text-ink-muted">
                      {dict.caseStudy.explorationIndex}
                    </p>
                    <h2 className="mt-4 text-editorial-h2 text-ink">
                      {dict.caseStudy.explorationHeading}
                    </h2>
                  </div>
                  <div className="lg:col-span-7 lg:col-start-6">
                    <p className="text-base leading-relaxed text-ink-secondary">
                      {project.visualExploration.summary}
                    </p>
                    <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3">
                      {project.visualExploration.pillars.map((pillar) => (
                        <div key={pillar.label}>
                          <p className="text-meta text-ink-muted">
                            {pillar.label}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-ink">
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Exploration Plates */}
              <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
                {project.visualExploration.images.map((img, idx) => (
                  <Reveal key={img.src + idx} delay={idx * 0.08}>
                    <figure>
                      <EditorialImage
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        containerClassName="aspect-[4/3] w-full rounded-[24px]"
                      />
                      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                        {img.caption}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>

          {/* 05 — FINAL OUTCOME */}
          <section className="border-t border-border bg-surface/55 py-16 md:py-24">
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-meta text-ink-muted">
                      {dict.caseStudy.outcomeIndex}
                    </p>
                    <h2 className="mt-4 text-editorial-h2 text-ink">
                      {dict.caseStudy.outcomeHeading}
                    </h2>
                  </div>

                  <div className="lg:col-span-7 lg:col-start-6">
                    <p className="text-editorial-lead text-ink">
                      {project.finalOutcome.summary}
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-6 border-y border-border py-6 sm:grid-cols-3">
                      {project.finalOutcome.highlights.map((item) => (
                        <div key={item.label}>
                          <p className="text-meta text-ink-muted">
                            {item.label}
                          </p>
                          <p className="mt-2 text-base font-medium text-ink">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8">
                      <p className="text-meta text-ink-muted">
                        {dict.caseStudy.deliverablesLabel}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.deliverables.map((item) => (
                          <span
                            key={item}
                            className="border border-border bg-bg px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>

          {/* 05B — YOUTUBE VIDEO SHOWREEL & FILM SAMPLES */}
          {videoUrls.length > 0 ? (
            <section className="border-t border-border bg-dark-bg py-16 text-dark-ink md:py-24">
              <Container>
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-dark-border pb-6">
                    <div>
                      <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                        <Film className="h-3.5 w-3.5" />
                        <span>VIDEO SHOWREEL &amp; FILM SAMPLES</span>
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

          {/* 06 — GALLERY */}
          <section className="border-t border-border py-16 md:py-24 lg:py-32">
            <Container>
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
                  <div>
                    <p className="text-meta text-ink-muted">
                      {dict.caseStudy.galleryIndex}
                    </p>
                    <h2 className="mt-3 text-editorial-h2 text-ink">
                      {dict.caseStudy.galleryHeading}
                    </h2>
                  </div>
                  <p className="text-meta text-ink-muted">
                    {String(project.gallery.length).padStart(2, "0")}{" "}
                    {dict.caseStudy.platesLabel}
                  </p>
                </div>
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {project.gallery.map((frame, idx) => {
                  const spanClass =
                    frame.layout === "full"
                      ? "lg:col-span-12"
                      : frame.layout === "wide"
                      ? "lg:col-span-7"
                      : frame.layout === "narrow"
                      ? "lg:col-span-5"
                      : "lg:col-span-6";

                  const aspectClass =
                    frame.layout === "full"
                      ? "aspect-[16/9]"
                      : frame.layout === "narrow"
                      ? "aspect-[4/5]"
                      : "aspect-[16/10]";

                  return (
                    <Reveal
                      key={frame.caption + idx}
                      delay={idx * 0.06}
                      className={spanClass}
                    >
                      <figure>
                        <EditorialImage
                          src={frame.src}
                          alt={frame.alt}
                          fill
                          sizes={
                            frame.layout === "full"
                              ? "100vw"
                              : "(max-width: 1024px) 100vw, 55vw"
                          }
                          containerClassName={`w-full rounded-[24px] ${aspectClass}`}
                        />
                        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                          {frame.caption}
                        </figcaption>
                      </figure>
                    </Reveal>
                  );
                })}
              </div>

              {/* Project Inquiry Bar */}
              <Reveal>
                <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center">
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
                    {nextProject.title}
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
