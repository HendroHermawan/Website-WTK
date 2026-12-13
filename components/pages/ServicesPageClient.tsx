"use client";

import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function ServicesPageClient() {
  const dict = getDictionary("en");

  return (
    <PageShell>
      {({ openInquiry }) => (
        <>
          <section className="pt-[118px] pb-20 md:pt-[142px] md:pb-28">
            <Container>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/25" />
                  <span className="text-meta text-ink-secondary">
                    SERVICES — SIX CORE DISCIPLINES
                  </span>
                </div>
                <h1 className="text-display-xl mt-7 text-ink">
                  WHAT WE CREATE.
                </h1>
                <p className="text-editorial-lead mt-6 max-w-[54ch] text-ink-secondary">
                  {dict.disciplines.description}
                </p>
              </Reveal>

              <div className="mt-16 space-y-10">
                {dict.disciplines.items.map((item, idx) => (
                  <Reveal key={item.slug} delay={0.04 * idx}>
                    <div
                      id={item.slug}
                      className="scroll-mt-28 grid grid-cols-1 items-center gap-8 rounded-[30px] border border-border bg-surface-elevated p-6 md:p-8 lg:grid-cols-12"
                    >
                      <div
                        className={`lg:col-span-5 ${
                          idx % 2 === 1 ? "lg:order-2" : ""
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-surface">
                          <EditorialImage
                            src={item.thumbnail}
                            alt={item.thumbnailAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            containerClassName="h-full w-full"
                          />
                          <span className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-ink">
                            {item.index}
                          </span>
                        </div>
                      </div>

                      <div
                        className={`lg:col-span-7 ${
                          idx % 2 === 1 ? "lg:order-1" : ""
                        }`}
                      >
                        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.03em] text-ink">
                          {item.title}
                        </h2>
                        <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-ink-secondary">
                          {item.summary}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-border pt-5 sm:grid-cols-2">
                          {item.deliverables.map((del) => (
                            <div
                              key={del}
                              className="flex items-center gap-2 text-sm text-ink"
                            >
                              <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/30" />
                              <span>{del}</span>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => openInquiry(item.title)}
                          className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-ink py-2 pl-5 pr-2 text-xs font-medium uppercase tracking-[0.06em] text-bg transition-colors hover:bg-ink/90"
                        >
                          <span>Inquire about {item.title}</span>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-12">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>

          <CreativeApproachSection />
          <ContactCtaSection onOpenInquiry={() => openInquiry()} />
        </>
      )}
    </PageShell>
  );
}
