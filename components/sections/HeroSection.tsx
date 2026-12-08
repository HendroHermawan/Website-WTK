"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
import { HERO_CONTENT } from "@/data/homepage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface HeroSectionProps {
  locale?: Locale;
  onOpenInquiry: () => void;
}

export function HeroSection({
  locale = DEFAULT_LOCALE,
  onOpenInquiry,
}: HeroSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section className="pt-[108px] pb-20 md:pt-[132px] md:pb-28 lg:pt-[148px] lg:pb-36">
      <Container>
        {/* Top Swiss Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5"
        >
          <p className="text-meta text-ink-muted">{dict.hero.eyebrow}</p>
          <p className="text-meta hidden text-ink-muted sm:block">
            {dict.hero.disciplineTag}
          </p>
        </motion.div>

        {/* Bold Editorial Headline */}
        <div className="mt-10 md:mt-14 lg:mt-16">
          <h1 className="text-display-xl max-w-[16ch] text-ink">
            {dict.hero.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.8,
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
        </div>

        {/* Asymmetric Subheadline & Primary CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 gap-8 md:mt-14 lg:grid-cols-12 lg:items-end"
        >
          <p className="text-editorial-lead max-w-[44ch] text-ink-secondary lg:col-span-6">
            {dict.hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 border border-ink bg-ink px-7 py-4 text-sm font-medium tracking-[-0.01em] text-bg transition-all duration-200 hover:bg-transparent hover:text-ink active:scale-[0.98]"
            >
              <span>{dict.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="group inline-flex items-center gap-2 border border-border px-6 py-4 text-sm font-medium tracking-[-0.01em] text-ink transition-all duration-200 hover:border-ink active:scale-[0.98]"
            >
              <span>{dict.hero.secondaryCta}</span>
              <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
            </button>
          </div>
        </motion.div>

        {/* Full-Width Primary Editorial Visual with Subtle Parallax & Reveal */}
        <figure className="mt-12 md:mt-16">
          <SubtleParallax
            offset={22}
            className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/10]"
          >
            <EditorialImage
              src={HERO_CONTENT.image}
              alt={HERO_CONTENT.imageAlt}
              fill
              priority
              immediate
              delay={0.22}
              sizes="(max-width: 768px) 100vw, (max-width: 1440px) 94vw, 1344px"
              containerClassName="h-full w-full"
              imageClassName="object-center"
            />
          </SubtleParallax>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 text-meta text-ink-muted">
            <span>{dict.hero.caption}</span>
            <span>{dict.hero.scrollCue}</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
