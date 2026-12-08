"use client";

import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
import { ABOUT_CONTENT } from "@/data/homepage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface AboutStudioSectionProps {
  locale?: Locale;
  onOpenInquiry: () => void;
}

export function AboutStudioSection({
  locale = DEFAULT_LOCALE,
  onOpenInquiry,
}: AboutStudioSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border py-20 md:py-28 lg:py-36"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left — Portrait Editorial Studio Photograph with Subtle Parallax */}
          <Reveal className="lg:col-span-5">
            <figure>
              <SubtleParallax offset={18} className="aspect-[4/5] w-full">
                <EditorialImage
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  containerClassName="h-full w-full"
                />
              </SubtleParallax>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                <span>PT WARNA TIMUR KREASINDO</span>
                <span>{dict.about.captionRight}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right — Editorial Introduction & Principles */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="text-meta text-ink-muted">
                {dict.about.indexLabel}
              </p>
              <h2 className="mt-5 text-display-l text-ink">
                {dict.about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-8 text-editorial-lead max-w-[48ch] text-ink">
                {dict.about.lead}
              </p>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
                {dict.about.body}
              </p>
            </Reveal>

            {/* Studio Principles Hairline List */}
            <Reveal delay={0.14}>
              <div className="mt-12 border-t border-border">
                {dict.about.principles.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-2 border-b border-border py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="text-meta text-ink-muted sm:col-span-4">
                      {item.label}
                    </span>
                    <span className="text-base font-medium tracking-[-0.01em] text-ink sm:col-span-8">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#approach"
                  className="group inline-flex items-center gap-2 border-b border-ink pb-1.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{dict.about.approachLink}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="text-sm text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {dict.about.credentialsBtn}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
