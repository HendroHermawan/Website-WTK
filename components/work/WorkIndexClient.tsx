"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/projects";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useCmsProjects } from "@/components/cms/CmsLiveProvider";

interface WorkIndexClientProps {
  locale?: Locale;
}

export function WorkIndexClient({
  locale = DEFAULT_LOCALE,
}: WorkIndexClientProps) {
  const dict = getDictionary(locale);
  const projects = useCmsProjects();
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <>
          {/* Editorial Page Header */}
          <section className="pt-[116px] pb-14 md:pt-[140px] md:pb-20">
            <Container>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5"
              >
                <p className="text-meta text-ink-muted">
                  {dict.workPage.eyebrow}
                </p>
                <span className="border border-border bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary">
                  {dict.workPage.demoBadge}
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
                    className="text-display-xl text-ink"
                  >
                    {dict.workPage.title}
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
                  <p className="text-editorial-lead max-w-[42ch] text-ink-secondary">
                    {dict.workPage.lead}
                  </p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                    {dict.workPage.demoNote}
                  </p>
                </motion.div>
              </div>

              {/* 6-Category Swiss Filter Bar */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="flex flex-wrap items-center gap-2"
                >
                  {PROJECT_CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;
                    const count =
                      category === "All"
                        ? projects.length
                        : projects.filter((p) => p.category === category).length;
                    const displayLabel =
                      category === "All"
                        ? dict.workPage.allLabel
                        : dict.workPage.categoryLabels[category];

                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(category)}
                        className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors active:scale-[0.98] ${
                          isActive
                            ? "text-bg"
                            : "bg-surface-elevated text-ink-secondary hover:text-ink"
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
                            className="absolute inset-0 rounded-full bg-ink"
                          />
                        ) : null}
                        <span className="relative z-10">{displayLabel}</span>
                        <span
                          className={`relative z-10 ${
                            isActive ? "text-accent" : "text-ink-muted"
                          }`}
                        >
                          ({String(count).padStart(2, "0")})
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-meta hidden text-ink-muted xl:block">
                  {dict.workPage.showingPrefix}{" "}
                  {String(filteredProjects.length).padStart(2, "0")}{" "}
                  {dict.workPage.ofLabel}{" "}
                  {String(projects.length).padStart(2, "0")}
                </p>
              </div>
            </Container>
          </section>

          {/* Editorial Asymmetric Project Grid */}
          <section className="pb-24 md:pb-32 lg:pb-40">
            <Container>
              <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
                {filteredProjects.map((project, idx) => {
                  const isAllView = activeCategory === "All";
                  const isWide = isAllView && (idx % 4 === 0 || idx % 4 === 3);
                  const isOffset =
                    isAllView && (idx % 4 === 1 || idx % 4 === 3);

                  const colSpanClass = isAllView
                    ? isWide
                      ? "lg:col-span-7"
                      : "lg:col-span-5"
                    : "lg:col-span-6";

                  const aspectClass =
                    isWide || !isAllView
                      ? "aspect-[16/10]"
                      : "aspect-[4/5] max-h-[620px]";

                  return (
                    <Reveal
                      key={project.slug}
                      delay={0.05 * (idx % 2)}
                      className={`${colSpanClass} ${isOffset ? "lg:mt-16" : ""}`}
                    >
                      <Link
                        href={`/${locale}/work/${project.slug}`}
                        data-cursor="View"
                        className="group block focus-visible:outline-none"
                      >
                        <div
                          className={`relative w-full overflow-hidden rounded-[28px] bg-surface ${aspectClass}`}
                        >
                          <EditorialImage
                            src={project.coverImageUrl}
                            alt={project.coverAlt || project.title}
                            fill
                            priority={idx < 2}
                            immediate={idx < 2}
                            sizes={
                              isWide
                                ? "(max-width: 1024px) 100vw, 58vw"
                                : "(max-width: 1024px) 100vw, 45vw"
                            }
                            containerClassName="h-full w-full"
                            imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                          />

                          <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/12" />

                          {project.isDemo ? (
                            <span className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                              DEMO
                            </span>
                          ) : null}

                          <span className="pointer-events-none absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-surface-elevated/95 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <span>{dict.workPage.viewCaseStudy}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>

                        {/* Metadata Row */}
                        <div className="editorial-rule-hover mt-5 flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                          <span>
                            {project.indexCode} /{" "}
                            {dict.workPage.categoryLabels[project.category]}
                          </span>
                          <span>{project.year}</span>
                        </div>

                        {/* Title, Client & Summary */}
                        <div className="mt-4 flex items-start justify-between gap-4">
                          <div>
                            <h2 className="text-xl font-medium tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                              {project.title}
                            </h2>
                            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                              {project.clientName}
                            </p>
                            <p className="mt-3 max-w-[50ch] text-sm leading-relaxed text-ink-secondary">
                              {project.summary}
                            </p>
                          </div>

                          <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border text-ink transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
