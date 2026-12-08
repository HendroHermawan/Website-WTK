"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface CreativeApproachSectionProps {
  locale?: Locale;
}

export function CreativeApproachSection({
  locale = DEFAULT_LOCALE,
}: CreativeApproachSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section
      id="approach"
      className="scroll-mt-24 border-t border-border py-20 md:py-28 lg:py-36"
    >
      <Container>
        <Reveal>
          <SectionHeader
            indexLabel={dict.approach.indexLabel}
            title={dict.approach.title}
            description={dict.approach.description}
            action={
              <span className="text-meta text-ink-muted">
                {dict.approach.countLabel}
              </span>
            }
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {dict.approach.steps.map((step, idx) => (
            <Reveal key={step.index} delay={idx * 0.07}>
              <div className="flex h-full flex-col border-t border-ink pt-6">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.08em]">
                  <span className="text-accent">{step.index}</span>
                  <span className="text-ink-muted">{step.phase}</span>
                </div>

                <h3 className="mt-8 text-2xl font-medium tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
