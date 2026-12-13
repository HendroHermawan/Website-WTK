"use client";

import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { SubtleParallax } from "@/components/motion/SubtleParallax";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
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

              {/* Leadership & Clients Placeholder Block (No Fabricated Claims) */}
              <div className="mt-20 grid grid-cols-1 gap-6 border-t border-border pt-14 md:grid-cols-2">
                <div className="rounded-[26px] border border-border bg-surface-elevated p-7">
                  <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase text-ink">
                    CMS PLACEHOLDER
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-ink">
                    Leadership &amp; Multidisciplinary Team
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    [Placeholder: Add verified WTK leadership profiles, creative
                    directors, strategists, photographers, and designers when
                    ready.]
                  </p>
                </div>
                <div className="rounded-[26px] border border-border bg-surface-elevated p-7">
                  <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase text-ink">
                    CMS PLACEHOLDER
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-ink">
                    Selected Partners &amp; Industries
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    [Placeholder: Add approved corporate client names, partner
                    logos, and verified recognition once publication approval is
                    confirmed.]
                  </p>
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
