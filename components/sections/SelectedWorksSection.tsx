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
  const featured = allProjects.filter((p) => p.featured);
  const displayProjects = (featured.length >= 6 ? featured : allProjects).slice(
    0,
    9
  );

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
              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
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
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[#171717] transition-transform group-hover:rotate-12">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </Reveal>

        {/* Clean, Aligned 3-Column Editorial Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {displayProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={0.04 * (idx % 3)}>
              <Link
                href={`/${locale}/work/${project.slug}`}
                data-cursor={locale === "id" ? "LIHAT" : "VIEW"}
                className="group flex h-full flex-col justify-between rounded-[24px] border border-border/80 bg-surface-elevated p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_20px_50px_-28px_rgba(23,23,23,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-surface">
                    <EditorialImage
                      src={project.coverImageUrl}
                      alt={project.coverAlt || project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      containerClassName="h-full w-full"
                      imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-75" />

                    {/* Top Category Pill */}
                    <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/92 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#171717] backdrop-blur-sm">
                        {dict.workPage.categoryLabels[project.category]}
                      </span>
                      <span className="rounded-full bg-[#171717]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-white backdrop-blur-md">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Clean Aligned Card Copy */}
                  <div className="px-1.5 pt-4">
                    <p className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                      {project.clientName}
                    </p>
                    <h3 className="mt-1.5 line-clamp-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-ink-secondary">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 px-1.5 pt-3.5">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted transition-colors group-hover:text-ink">
                    {locale === "id" ? "Baca Studi Kasus" : "Read Case Study"}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg text-ink transition-all duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-[#171717]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
