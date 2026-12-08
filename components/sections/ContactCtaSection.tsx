"use client";

import { ArrowUpRight } from "lucide-react";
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
    <section
      id="contact"
      className="scroll-mt-24 bg-dark-bg py-24 text-dark-ink md:py-32 lg:py-40"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <p className="text-meta text-dark-muted">
                {dict.contactCta.eyebrow}
              </p>
              <h2 className="mt-6 text-display-l max-w-[18ch] text-dark-ink">
                {dict.contactCta.headline}
              </h2>
              <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-dark-muted">
                {dict.contactCta.subcopy}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-3 lg:items-end">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="group inline-flex items-center gap-3 border border-dark-ink bg-dark-ink px-7 py-4 text-sm font-medium text-dark-bg transition-all duration-200 hover:bg-transparent hover:text-dark-ink active:scale-[0.98]"
              >
                <span>{dict.contactCta.buttonLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-dark-muted transition-colors hover:text-dark-ink"
              >
                {SITE_INFO.email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
