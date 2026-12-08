"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface ServicesSectionProps {
  locale?: Locale;
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({
  locale = DEFAULT_LOCALE,
  onSelectService,
}: ServicesSectionProps) {
  const dict = getDictionary(locale);
  const [openIndex, setOpenIndex] = useState<string>("01");

  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-border bg-surface/55 py-20 md:py-28 lg:py-36"
    >
      <Container>
        <Reveal>
          <SectionHeader
            indexLabel={dict.servicesSection.indexLabel}
            title={dict.servicesSection.title}
            description={dict.servicesSection.description}
            action={
              <span className="text-meta text-ink-muted">
                {dict.servicesSection.countLabel}
              </span>
            }
          />
        </Reveal>

        <div className="mt-14 border-t border-border lg:mt-16">
          {dict.servicesSection.items.map((service) => {
            const isOpen = openIndex === service.index;

            return (
              <div key={service.index} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? "" : service.index)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-12 items-center gap-4 py-6 text-left transition-colors md:py-8"
                >
                  <span className="col-span-2 font-mono text-xs text-ink-muted lg:col-span-1">
                    {service.index}
                  </span>

                  <span className="col-span-8 text-2xl font-medium tracking-[-0.025em] text-ink transition-colors group-hover:text-accent sm:text-3xl lg:col-span-5 lg:text-[2rem]">
                    {service.title}
                  </span>

                  <span className="hidden text-sm leading-relaxed text-ink-secondary lg:col-span-5 lg:block">
                    {service.summary}
                  </span>

                  <span className="col-span-2 flex justify-end lg:col-span-1">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                        isOpen
                          ? "border-ink bg-ink text-bg"
                          : "border-border text-ink group-hover:border-ink"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:pb-10">
                        <div className="lg:col-span-5 lg:col-start-2">
                          <p className="text-sm leading-relaxed text-ink-secondary lg:hidden">
                            {service.summary}
                          </p>
                          <p className="mt-4 text-meta text-ink-muted lg:mt-0">
                            {dict.servicesSection.deliverablesLabel}
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2 text-sm text-ink"
                              >
                                <span className="h-1 w-1 shrink-0 bg-accent" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-end lg:col-span-5 lg:col-start-8 lg:justify-end">
                          <button
                            type="button"
                            onClick={() => onSelectService(service.title)}
                            className="group inline-flex items-center gap-2 border border-ink px-5 py-3 text-xs font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-ink hover:text-bg"
                          >
                            <span>
                              {dict.servicesSection.inquirePrefix}{" "}
                              {service.title}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
