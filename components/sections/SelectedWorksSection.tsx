"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary, getLocalizedProjects } from "@/lib/i18n/dictionaries";

interface SelectedWorksSectionProps {
  locale?: Locale;
}

export function SelectedWorksSection({
  locale = DEFAULT_LOCALE,
}: SelectedWorksSectionProps) {
  const dict = getDictionary(locale);
  const allProjects = getLocalizedProjects(locale);
  const featuredProjects = allProjects.filter((p) => p.featured);

  return (
    <section id="work" className="scroll-mt-24 py-20 md:py-28 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeader
            indexLabel={dict.selectedWorks.indexLabel}
            title={dict.selectedWorks.title}
            description={dict.selectedWorks.description}
            action={
              <Link
                href={`/${locale}/work`}
                className="group inline-flex items-center gap-2 border-b border-ink pb-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>
                  {dict.selectedWorks.viewAll} (
                  {String(allProjects.length).padStart(2, "0")})
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            }
          />
        </Reveal>

        {/* Asymmetric 12-Column Editorial Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-16 lg:mt-16 lg:grid-cols-12 lg:gap-y-24">
          {featuredProjects.map((project, idx) => {
            const isWide = idx === 0 || idx === 3;
            const isOffset = idx === 1 || idx === 3;
            const spanClass = isWide ? "lg:col-span-7" : "lg:col-span-5";
            const aspectClass = isWide
              ? "aspect-[16/10]"
              : "aspect-[4/5] max-h-[620px]";

            return (
              <Reveal
                key={project.slug}
                delay={0.06 * (idx % 2)}
                className={`${spanClass} ${isOffset ? "lg:mt-20" : ""}`}
              >
                <Link
                  href={`/${locale}/work/${project.slug}`}
                  data-cursor="View"
                  className="group block focus-visible:outline-none"
                >
                  <div className={`relative w-full ${aspectClass}`}>
                    <EditorialImage
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes={
                        isWide
                          ? "(max-width: 1024px) 100vw, 58vw"
                          : "(max-width: 1024px) 100vw, 42vw"
                      }
                      containerClassName="h-full w-full"
                      imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
                    {project.isDemo ? (
                      <span className="absolute left-4 top-4 z-10 bg-bg/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink backdrop-blur-sm">
                        DEMO
                      </span>
                    ) : null}
                  </div>

                  {/* Metadata Hairline Row with Animated Sweep */}
                  <div className="editorial-rule-hover mt-5 flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    <span>
                      {project.index} /{" "}
                      {dict.workPage.categoryLabels[project.category]}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  {/* Title & Summary */}
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                        {project.client}
                      </p>
                      <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ink-secondary">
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
  );
}
