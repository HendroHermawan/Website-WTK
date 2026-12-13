"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SITE_INFO } from "@/data/homepage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface ContactCtaSectionProps {
  locale?: Locale;
  onOpenInquiry: () => void;
}

export function ContactCtaSection({
  locale = DEFAULT_LOCALE,
  onOpenInquiry,
}: ContactCtaSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-24 lg:py-28">
      <Container>
        <Reveal>
          {/* Rounded Dark Editorial Banner (Reference Image 2 inspired) */}
          <div className="relative overflow-hidden rounded-[32px] bg-dark-bg px-7 py-14 text-dark-ink sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            {/* Subtle Sculptural Glass Background on Right */}
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-85 lg:block">
              <Image
                src="/images/cta-dark-sculpture.jpg"
                alt=""
                fill
                sizes="50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/55 to-transparent" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <p className="text-meta text-dark-muted">
                {dict.contactCta.eyebrow}
              </p>

              <h2 className="text-display-l mt-5 text-dark-ink">
                <span className="block">{dict.contactCta.headlineTop}</span>
                <span className="block text-accent">
                  {dict.contactCta.headlineHighlight}
                </span>
              </h2>

              <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-dark-muted">
                {dict.contactCta.subcopy}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="group inline-flex items-center gap-3 rounded-full bg-surface-elevated py-2 pl-6 pr-2 text-sm font-semibold text-ink transition-all duration-200 hover:bg-accent active:scale-[0.98]"
                >
                  <span>{dict.contactCta.buttonLabel}</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-accent transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>

                <Link
                  href="/contact"
                  className="rounded-full border border-dark-border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-dark-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {SITE_INFO.email}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
