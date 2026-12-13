"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import {
  useCmsHomepage,
  useCmsServices,
} from "@/components/cms/CmsLiveProvider";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface ServicesSectionProps {
  locale?: Locale;
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({
  locale = DEFAULT_LOCALE,
}: ServicesSectionProps) {
  const dict = getDictionary(locale);
  const liveServices = useCmsServices();
  const hp = useCmsHomepage();

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-surface/70 py-20 md:py-28 lg:py-36"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-meta text-ink-muted">
                {dict.disciplines.eyebrow}
              </p>
              <h2 className="text-display-l mt-3 text-ink">
                {hp.servicesHeadline || dict.disciplines.headline}
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
                {hp.servicesDescription || dict.disciplines.description}
              </p>
            </div>

            <Link
              href={`/${locale}/services`}
              className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-ink/20 bg-surface-elevated py-2 pl-5 pr-2 text-xs font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink"
            >
              <span>{dict.disciplines.allServicesLabel}</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-accent transition-transform group-hover:rotate-12">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </Reveal>

        {/* 6 Editorial Discipline Cards with Multi-Photo Preview */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {liveServices.map((item, idx) => {
            const images =
              item.images && item.images.length > 0
                ? item.images
                : ["/images/wtk/portfolio/bni-backdrop.jpg"];
            const primaryImg = images[0];
            const extraImgs = images.slice(1, 4);
            const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

            return (
              <Reveal key={item.id} delay={0.05 * (idx % 3)}>
                <Link
                  href={`/${locale}/services#${slug}`}
                  data-cursor={locale === "id" ? "LIHAT" : "VIEW"}
                  className="group flex h-full flex-col justify-between rounded-[26px] border border-border/80 bg-surface-elevated p-4 transition-all duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_18px_45px_-28px_rgba(23,23,23,0.22)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-surface">
                      <EditorialImage
                        src={primaryImg}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        containerClassName="h-full w-full"
                        imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                      <span className="absolute left-3.5 top-3.5 z-10 inline-flex items-center rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-semibold text-ink">
                        {item.indexCode}
                      </span>
                      {images.length > 1 ? (
                        <span className="absolute bottom-3 right-3 z-10 rounded-full bg-dark-bg/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-dark-ink backdrop-blur-sm">
                          {images.length} Photos
                        </span>
                      ) : null}
                    </div>

                    {/* Mini Multi-Photo Strip */}
                    {extraImgs.length > 0 ? (
                      <div className="mt-2.5 grid grid-cols-3 gap-2">
                        {extraImgs.map((thumb, tIdx) => (
                          <div
                            key={thumb + tIdx}
                            className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface"
                          >
                            <Image
                              src={thumb}
                              alt={`${item.title} preview ${tIdx + 2}`}
                              fill
                              unoptimized={thumb.startsWith("/api/uploads/")}
                              sizes="120px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : null}

                    <div className="px-2 pt-4">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.025em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/70 px-2 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors group-hover:text-ink-secondary">
                      <span>{dict.disciplines.exploreLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-ink transition-all duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-accent"
                    >
                      <ArrowUpRight className="h-4 w-4" />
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
