"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import {
  useCmsServices,
  useCmsProjects,
} from "@/components/cms/CmsLiveProvider";
import {
  SERVICE_PILLARS,
  getLocalizedPillar,
  getPillarForService,
  getRelatedProjectsForService,
  getServiceSlug,
} from "@/lib/cms/services-pillars";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";

export function ServicesPageClient() {
  const pathname = usePathname();
  const locale: Locale = pathname?.startsWith("/id") ? "id" : DEFAULT_LOCALE;
  const services = useCmsServices();
  const projects = useCmsProjects();

  const [activePillar, setActivePillar] = useState<string>("all");

  const visibleServices =
    activePillar === "all"
      ? services
      : services.filter((svc) => {
          const pillar = SERVICE_PILLARS.find((p) => p.id === activePillar);
          return pillar ? pillar.serviceCodes.includes(svc.indexCode) : true;
        });

  const activePillarRaw = SERVICE_PILLARS.find((p) => p.id === activePillar);
  const activePillarInfo = activePillarRaw
    ? getLocalizedPillar(activePillarRaw, locale)
    : null;
  const isId = locale === "id";

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <>
          {/* 01 — INTEGRATED CREATIVE & PRODUCTION PARTNER HEADER */}
          <section className="pt-[118px] pb-20 md:pt-[142px] md:pb-28">
            <Container>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/25" />
                  <span className="text-meta text-ink-secondary">
                    {isId
                      ? "MITRA KREATIF & PRODUKSI TERINTEGRASI"
                      : "INTEGRATED CREATIVE & PRODUCTION PARTNER"}
                  </span>
                </div>

                <h1 className="text-display-xl mt-7 max-w-[16ch] text-ink">
                  {isId
                    ? "IDE KREATIF. PENGALAMAN BERMAKNA."
                    : "CREATIVE IDEAS. MEANINGFUL EXPERIENCES."}
                </h1>

                <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <p className="text-editorial-lead text-ink lg:col-span-7">
                    {isId
                      ? "Warna Timur Kreasindo adalah mitra produksi kreatif yang berfokus pada komunikasi visual, produksi audiovisual, dan pengalaman merek."
                      : "Warna Timur Kreasindo is a creative production partner specializing in visual communication, audiovisual production, and brand experiences."}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary sm:text-base lg:col-span-5">
                    {isId
                      ? "Kami memadukan kreativitas, teknologi, dan pemikiran strategis untuk mengubah gagasan menjadi cerita visual berdampak dan pengalaman bermakna—dari konsep hingga eksekusi akhir."
                      : "We combine creativity, technology, and strategic thinking to transform ideas into impactful visual stories and meaningful experiences. From concept development to final execution, we bring ideas to life."}
                  </p>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  {isId
                    ? "Strategi Kreatif · Produksi Visual · Komunikasi Digital · Pengalaman Merek"
                    : "Creative Strategy · Visual Production · Digital Communication · Brand Experiences"}
                </p>
              </Reveal>

              {/* 02 — 4-PILLAR INTERACTIVE FILTER BAR */}
              <div
                id="portfolio"
                className="scroll-mt-24 mt-12 border-y border-border py-5"
              >
                <div
                  role="tablist"
                  aria-label="Filter capabilities by pillar"
                  className="flex flex-wrap items-center gap-2.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePillar === "all"}
                    onClick={() => setActivePillar("all")}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors active:scale-[0.98] ${
                      activePillar === "all"
                        ? "bg-ink text-bg"
                        : "border border-border bg-surface-elevated text-ink-secondary hover:border-ink hover:text-ink"
                    }`}
                  >
                    <span>{isId ? "Semua Layanan" : "All Capabilities"}</span>
                    <span
                      className={
                        activePillar === "all"
                          ? "text-accent"
                          : "text-ink-muted"
                      }
                    >
                      ({String(services.length).padStart(2, "0")})
                    </span>
                  </button>

                  {SERVICE_PILLARS.map((rawPillar) => {
                    const pillar = getLocalizedPillar(rawPillar, locale);
                    const isActive = activePillar === pillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePillar(pillar.id)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors active:scale-[0.98] ${
                          isActive
                            ? "bg-ink text-bg"
                            : "border border-border bg-surface-elevated text-ink-secondary hover:border-ink hover:text-ink"
                        }`}
                      >
                        <span
                          className={isActive ? "text-accent" : "text-ink-muted"}
                        >
                          {pillar.code.replace(/^(PILLAR|PILAR)\s+/i, "")}
                        </span>
                        <span>{pillar.title}</span>
                      </button>
                    );
                  })}
                </div>

                {activePillarInfo ? (
                  <p className="mt-3 text-xs text-ink-secondary sm:text-sm">
                    <strong className="font-mono uppercase text-ink">
                      {activePillarInfo.code} — {activePillarInfo.title}:
                    </strong>{" "}
                    {activePillarInfo.subtitle}
                  </p>
                ) : null}
              </div>

              {/* 03 — 4-COLUMN DESKTOP / 2-COLUMN TABLET / 1-COLUMN MOBILE CLICKABLE CARDS */}
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {visibleServices.map((service, idx) => {
                  const pillar = getLocalizedPillar(
                    getPillarForService(service.indexCode),
                    locale
                  );
                  const slug = getServiceSlug(service.title, service.indexCode);
                  const primaryImg =
                    service.images && service.images.length > 0
                      ? service.images[0]
                      : "/images/wtk/portfolio/bni-backdrop.jpg";
                  const relatedCount = getRelatedProjectsForService(
                    service,
                    projects
                  ).length;

                  return (
                    <Reveal key={service.id} delay={0.04 * (idx % 4)}>
                      <Link
                        href={`/${locale}/services/${slug}`}
                        data-cursor={isId ? "JELAJAHI" : "EXPLORE"}
                        className="group flex h-full w-full flex-col justify-between rounded-[24px] border border-border/80 bg-surface-elevated p-3.5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/45 hover:shadow-[0_24px_60px_-30px_rgba(23,23,23,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <div className="w-full">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-surface">
                            <Image
                              src={primaryImg}
                              alt={service.title}
                              fill
                              unoptimized={primaryImg.startsWith("/api/uploads/")}
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                            />
                            <span className="absolute left-3 top-3 z-10 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
                              {service.indexCode}
                            </span>
                          </div>

                          <div className="px-1.5 pt-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                              {pillar.title}
                            </p>
                            <h2 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-ink/85">
                              {service.title}
                            </h2>
                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                              {service.summary}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex w-full items-center justify-between border-t border-border/70 px-1.5 pt-3.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                            <span>{isId ? "Jelajahi" : "Explore"}</span>
                            <span className="text-ink-muted">
                              · {relatedCount} {isId ? "Karya" : "Works"}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg text-ink transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-ink group-hover:bg-ink group-hover:text-accent"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </Container>
          </section>

          {/* 04 — CREATIVE PROCESS */}
          <CreativeApproachSection locale={locale} />

          {/* 05 — COMMERCIAL CLOSING CTA */}
          <section className="py-20 md:py-28">
            <Container>
              <Reveal>
                <div className="relative overflow-hidden rounded-[34px] border border-dark-border bg-dark-bg px-6 py-14 text-dark-ink sm:px-12 md:py-20 lg:px-16">
                  <div className="relative z-10 max-w-3xl">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                      {isId ? "BERMITRA DENGAN WTK" : "PARTNER WITH WTK"}
                    </p>
                    <h2 className="text-display-l mt-4 text-dark-ink">
                      {isId
                        ? "PUNYA PROYEK YANG INGIN DIWUJUDKAN?"
                        : "HAVE A PROJECT IN MIND?"}
                    </h2>
                    <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-dark-muted sm:text-lg">
                      {isId
                        ? "Mari wujudkan ide Anda menjadi karya yang bermakna. Baik pengembangan kreatif, produksi visual, komunikasi digital, maupun pengalaman merek menyeluruh—tim kami siap membantu."
                        : "Let's turn your ideas into something meaningful. Whether you need creative development, visual production, digital communication, or a complete brand experience, our team is ready to bring your vision to life."}
                    </p>
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/${locale}/contact`}
                        className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#171717] transition-all duration-200 hover:bg-accent hover:text-[#171717] active:scale-[0.98]"
                      >
                        <span>
                          {isId
                            ? "MARI BEKERJA SAMA"
                            : "LET'S WORK TOGETHER"}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] text-[#D9FF45] transition-transform duration-200 group-hover:translate-x-0.5">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => openInquiry()}
                        className="rounded-full border border-white/25 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.08em] text-dark-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        {isId ? "Brief Proyek Singkat" : "Quick Project Brief"}
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>
        </>
      )}
    </PageShell>
  );
}
