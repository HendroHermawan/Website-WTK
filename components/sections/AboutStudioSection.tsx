"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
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
      className="scroll-mt-24 border-t border-border/80 py-20 md:py-28 lg:py-36"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left — Sculptural Editorial Visual with Lime Accent Frame */}
          <Reveal className="lg:col-span-6">
            <figure>
              <SubtleParallax
                offset={16}
                className="aspect-[16/11] w-full rounded-[28px] bg-surface"
              >
                <EditorialImage
                  src="/images/studio-sculptural-wtk.jpg"
                  alt="Classical white plaster sculpture framed against an arched acid-lime studio backdrop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  containerClassName="h-full w-full"
                />
              </SubtleParallax>
              <figcaption className="mt-4 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                <span>PT WARNA TIMUR KREASINDO</span>
                <span>CREATIVE INNOVATION SPACE</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right — Oversized Editorial Intro & Principles */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-meta text-ink-muted">
                {dict.studioIntro.eyebrow}
              </p>
              <h2 className="text-display-l mt-4 text-ink">
                {dict.studioIntro.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-editorial-lead mt-7 max-w-[46ch] text-ink">
                {dict.studioIntro.lead}
              </p>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-ink-secondary">
                {dict.studioIntro.body}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {dict.studioIntro.principles.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-border/80 bg-surface-elevated p-4"
                  >
                    <p className="text-meta text-ink-muted">{item.label}</p>
                    <p className="mt-2 text-sm font-medium leading-snug text-ink">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/studio"
                  className="group inline-flex items-center gap-3 rounded-full border border-ink bg-transparent py-2 pl-5 pr-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
                >
                  <span>{dict.studioIntro.ctaLabel}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink transition-colors group-hover:bg-accent">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="text-sm font-medium text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {dict.studioIntro.credentialsBtn}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
