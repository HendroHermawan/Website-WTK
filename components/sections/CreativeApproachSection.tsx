"use client";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useCmsHomepage } from "@/components/cms/CmsLiveProvider";

interface CreativeApproachSectionProps {
  locale?: Locale;
}

export function CreativeApproachSection({
  locale = DEFAULT_LOCALE,
}: CreativeApproachSectionProps) {
  const dict = getDictionary(locale);
  const hp = useCmsHomepage();

  const processSteps =
    hp.processSteps && hp.processSteps.length > 0
      ? hp.processSteps
      : dict.process.steps;

  return (
    <section
      id="approach"
      className="scroll-mt-24 border-t border-border/80 bg-surface/65 py-20 md:py-28 lg:py-36"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-meta text-ink-muted">{dict.process.eyebrow}</p>
              <h2 className="text-display-l mt-3 text-ink">
                {hp.processHeadline ? (
                  hp.processHeadline
                ) : (
                  dict.process.headlineLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))
                )}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[44ch] text-base leading-relaxed text-ink-secondary">
                {hp.processDescription || dict.process.description}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Four Editorial Process Stages */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {processSteps.map((step, idx) => (
            <Reveal key={step.index} delay={idx * 0.07}>
              <div className="flex h-full flex-col justify-between rounded-[26px] border border-border/80 bg-surface-elevated p-6 transition-colors duration-300 hover:border-ink/40">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-ink">
                      {step.index}
                    </span>
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink">
                      {step.phase}
                    </span>
                  </div>

                  <h3 className="mt-8 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 h-px w-full bg-border/80" />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
