"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useCmsProjects } from "@/components/cms/CmsLiveProvider";

interface SelectedWorksSectionProps {
  locale?: Locale;
}

export function SelectedWorksSection({
  locale = DEFAULT_LOCALE,
}: SelectedWorksSectionProps) {
  const dict = getDictionary(locale);
  const allProjects = useCmsProjects();
  const featuredProjects = allProjects.filter((p) => p.featured);

  return (
    <section id="work" className="scroll-mt-24 py-20 md:py-28 lg:py-36">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-meta text-ink-muted">
                {dict.selectedWorks.eyebrow}
              </p>
              <h2 className="text-display-l mt-3 text-ink">
                {dict.selectedWorks.headline}
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
                {dict.selectedWorks.description}
              </p>
            </div>

            <Link
              href={`/${locale}/work`}
              className="group inline-flex w-fit items-center gap-2.5 rounded-full bg-ink py-2 pl-5 pr-2 text-xs font-medium uppercase tracking-[0.06em] text-bg transition-colors hover:bg-ink/90"
            >
              <span>
                {dict.selectedWorks.viewAll} (
                {String(allProjects.length).padStart(2, "0")})
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-12">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </Reveal>

        {/* Visual Centerpiece — Asymmetric Rounded Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 lg:mt-16 lg:grid-cols-12 lg:gap-y-20">
          {featuredProjects.map((project, idx) => {
            const isWide = idx === 0 || idx === 3;
            const isOffset = idx === 1 || idx === 3;
            const spanClass = isWide ? "lg:col-span-7" : "lg:col-span-5";
            const aspectClass = isWide
              ? "aspect-[16/10]"
              : "aspect-[4/5] max-h-[600px]";

            return (
              <Reveal
                key={project.slug}
                delay={0.06 * (idx % 2)}
                className={`${spanClass} ${isOffset ? "lg:mt-16" : ""}`}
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
                      sizes={
                        isWide
                          ? "(max-width: 1024px) 100vw, 58vw"
                          : "(max-width: 1024px) 100vw, 42vw"
                      }
                      containerClassName="h-full w-full"
                      imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

                    {/* Top Badges */}
                    <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                      <span className="rounded-full bg-surface-elevated/92 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink backdrop-blur-sm">
                        {dict.workPage.categoryLabels[project.category]}
                      </span>
                      {project.isDemo ? (
                        <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                          DEMO
                        </span>
                      ) : null}
                    </div>

                    {/* Bottom Circular Action Overlay (Reference 2 inspired) */}
                    <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between">
                      <span className="rounded-full bg-dark-bg/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-dark-ink backdrop-blur-md">
                        {project.year}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated text-ink shadow-md transition-all duration-300 group-hover:bg-accent">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  {/* Clean Editorial Caption Below */}
                  <div className="mt-5 px-1">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-ink-secondary sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      {project.clientName}
                    </p>
                    <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
