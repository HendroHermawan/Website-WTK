"use client";

import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { VERIFIED_CLIENTS } from "@/data/projects";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function StudioPageClient() {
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
                    STUDIO — PT WARNA TIMUR KREASINDO
                  </span>
                </div>
                <h1 className="text-display-xl mt-7 max-w-[14ch] text-ink">
                  A CREATIVE SPACE FOR BOLD IDEAS.
                </h1>
                <p className="text-editorial-lead mt-6 max-w-[54ch] text-ink-secondary">
                  {dict.studioIntro.lead}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-12">
                <SubtleParallax
                  offset={18}
                  className="aspect-[16/9] w-full rounded-[32px] bg-surface lg:aspect-[21/9]"
                >
                  <EditorialImage
                    src="/images/studio-about.jpg"
                    alt="Minimalist sunlit creative studio interior"
                    fill
                    priority
                    immediate
                    sizes="100vw"
                    containerClassName="h-full w-full"
                  />
                </SubtleParallax>
              </Reveal>

              <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-meta text-ink-muted">01 / PHILOSOPHY</p>
                  <h2 className="text-editorial-h2 mt-3 text-ink">
                    Where strategic clarity meets expressive art direction.
                  </h2>
                </div>
                <div className="space-y-5 lg:col-span-7">
                  <p className="text-base leading-relaxed text-ink-secondary">
                    {dict.studioIntro.body}
                  </p>
                  <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                    {dict.studioIntro.principles.map((p) => (
                      <div
                        key={p.label}
                        className="rounded-2xl border border-border bg-surface-elevated p-5"
                      >
                        <p className="text-meta text-ink-muted">{p.label}</p>
                        <p className="mt-2 text-sm font-medium text-ink">
                          {p.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verified Selected Clients & Partners */}
              <div className="mt-20 border-t border-border pt-14">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-meta text-ink-muted">
                      02 / SELECTED CLIENTS &amp; PARTNERS
                    </p>
                    <h2 className="text-editorial-h2 mt-3 text-ink">
                      Trusted by leading institutions and enterprises.
                    </h2>
                  </div>
                  <span className="rounded-full bg-accent px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                    VERIFIED WTK ARCHIVE
                  </span>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {VERIFIED_CLIENTS.map((client) => (
                    <div
                      key={client.name}
                      className="flex h-28 items-center justify-center rounded-[22px] border border-border/80 bg-surface-elevated p-5 transition-colors hover:border-ink/40"
                    >
                      <Image
                        src={client.logo}
                        alt={client.name}
                        width={140}
                        height={56}
                        className="max-h-12 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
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
