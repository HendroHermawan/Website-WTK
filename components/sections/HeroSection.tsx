"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useCmsHomepage } from "@/components/cms/CmsLiveProvider";

interface HeroSectionProps {
  locale?: Locale;
  onOpenInquiry: () => void;
}

export function HeroSection({
  locale = DEFAULT_LOCALE,
  onOpenInquiry,
}: HeroSectionProps) {
  const dict = getDictionary(locale);
  const hp = useCmsHomepage();
  const headlineLines = [hp.heroHeadlineLine1, hp.heroHeadlineLine2].filter(Boolean);

  return (
    <section className="relative overflow-hidden pt-[108px] pb-20 md:pt-[128px] md:pb-28 lg:pt-[140px] lg:pb-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Oversized Bold Typography & Pill CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface-elevated px-4 py-1.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/25"
              />
              <span className="text-meta text-ink-secondary">
                {hp.heroEyebrow || dict.hero.eyebrow}
              </span>
            </motion.div>

            <h1 className="text-display-xl mt-8 text-ink">
              {headlineLines.map((line, index) => (
                <span key={line + index} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.08 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-editorial-lead mt-7 max-w-[46ch] text-ink-secondary"
            >
              {hp.heroSubheadline || dict.hero.subheadline}
            </motion.p>

            {/* Pill CTA Group (Reference 2 inspired) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href={`/${locale}/work`}
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-medium text-bg transition-all duration-200 hover:bg-ink/90 active:scale-[0.98]"
              >
                <span>{dict.hero.primaryCta}</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="group inline-flex items-center gap-2.5 rounded-full border border-ink/20 bg-surface-elevated px-6 py-3.5 text-sm font-medium text-ink transition-all duration-200 hover:border-ink active:scale-[0.98]"
              >
                <span>{dict.hero.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </button>
            </motion.div>
          </div>

          {/* Right Column — Experimental Sculptural Editorial Visual */}
          <div className="relative lg:col-span-5">
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <SubtleParallax
                offset={18}
                className="aspect-[4/5] w-full rounded-[28px] bg-surface shadow-[0_24px_60px_-30px_rgba(23,23,23,0.18)]"
              >
                <EditorialImage
                  src={hp.heroImageUrl || "/images/hero-editorial-wtk.jpg"}
                  alt="PT Warna Timur Kreasindo Hero Visual"
                  fill
                  priority
                  immediate
                  delay={0.18}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  containerClassName="h-full w-full"
                  imageClassName="object-center"
                />
              </SubtleParallax>

              {/* Floating Editorial Studio Pill (Reference 2 inspired) */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface-elevated/95 px-5 py-3.5 backdrop-blur-md sm:absolute sm:-left-6 sm:bottom-8 sm:mt-0 sm:max-w-[300px] sm:rounded-full sm:shadow-lg">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-ink"
                  >
                    ✦
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[-0.01em] text-ink">
                      {dict.hero.badgeTitle}
                    </p>
                    <p className="text-[11px] text-ink-secondary">
                      {dict.hero.badgeSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </motion.figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
