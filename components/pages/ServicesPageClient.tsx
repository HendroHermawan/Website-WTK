"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { useCmsServices } from "@/components/cms/CmsLiveProvider";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { CmsService } from "@/lib/cms/types";

function ServiceGalleryCard({
  service,
  reverse,
  onInquire,
}: {
  service: CmsService;
  reverse: boolean;
  onInquire: (title: string) => void;
}) {
  const images =
    service.images && service.images.length > 0
      ? service.images
      : ["/images/wtk/portfolio/bni-backdrop.jpg"];
  const [activeIdx, setActiveIdx] = useState(0);
  const currentImg = images[activeIdx] ?? images[0];
  const slug = service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div
      id={slug}
      className="scroll-mt-28 grid grid-cols-1 items-start gap-8 rounded-[30px] border border-border bg-surface-elevated p-6 md:p-8 lg:grid-cols-12"
    >
      {/* Interactive Multi-Photo Gallery */}
      <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-surface">
          <Image
            src={currentImg}
            alt={`${service.title} — showcase ${activeIdx + 1}`}
            fill
            unoptimized={currentImg.startsWith("/api/uploads/")}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-all duration-500"
          />
          <span className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-ink">
            {service.indexCode}
          </span>
          <span className="absolute bottom-4 right-4 z-10 rounded-full bg-dark-bg/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-dark-ink backdrop-blur-sm">
            {activeIdx + 1} / {images.length}
          </span>
        </div>

        {/* Clickable Multi-Photo Thumbnail Strip */}
        {images.length > 1 ? (
          <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-5">
            {images.map((imgUrl, i) => (
              <button
                key={imgUrl + i}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`Lihat foto ${i + 1} ${service.title}`}
                className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-surface transition-all ${
                  activeIdx === i
                    ? "border-ink ring-2 ring-accent"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgUrl}
                  alt={`${service.title} thumbnail ${i + 1}`}
                  fill
                  unoptimized={imgUrl.startsWith("/api/uploads/")}
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Discipline Info & Deliverables */}
      <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.03em] text-ink">
          {service.title}
        </h2>
        <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-ink-secondary">
          {service.summary}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-border pt-5 sm:grid-cols-2">
          {service.deliverables.map((del) => (
            <div key={del} className="flex items-center gap-2 text-sm text-ink">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent ring-1 ring-ink/30" />
              <span>{del}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onInquire(service.title)}
          className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-ink py-2 pl-5 pr-2 text-xs font-medium uppercase tracking-[0.06em] text-bg transition-colors hover:bg-ink/90"
        >
          <span>Inquire about {service.title}</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-12">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </div>
  );
}

export function ServicesPageClient() {
  const dict = getDictionary("en");
  const services = useCmsServices();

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
                {services.map((service, idx) => (
                  <Reveal key={service.id} delay={0.04 * idx}>
                    <ServiceGalleryCard
                      service={service}
                      reverse={idx % 2 === 1}
                      onInquire={(title) => openInquiry(title)}
                    />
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
