"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Film,
  X,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import {
  useCmsServices,
  useCmsProjects,
} from "@/components/cms/CmsLiveProvider";
import {
  SERVICE_PILLARS,
  getPillarForService,
  getRelatedProjectsForService,
  getServiceSlug,
} from "@/lib/cms/services-pillars";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import type { CmsProject, CmsService } from "@/lib/cms/types";

function ServiceDetailModal({
  service,
  relatedProjects,
  locale,
  onClose,
  onInquire,
}: {
  service: CmsService;
  relatedProjects: CmsProject[];
  locale: Locale;
  onClose: () => void;
  onInquire: (title: string) => void;
}) {
  const pillar = getPillarForService(service.indexCode);
  const images =
    service.images && service.images.length > 0
      ? service.images
      : ["/images/wtk/portfolio/bni-backdrop.jpg"];
  const [activePhoto, setActivePhoto] = useState(0);
  const currentImg = images[activePhoto] ?? images[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-bg/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-detail-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-border bg-bg p-5 shadow-2xl sm:p-8 md:p-10"
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-ink">
              {service.indexCode}
            </span>
            <span className="rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-secondary">
              {pillar.code} · {pillar.title}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service detail"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink transition-colors hover:border-ink hover:bg-ink hover:text-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left — Interactive Multi-Photo Gallery */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-surface">
              <Image
                src={currentImg}
                alt={`${service.title} — showcase ${activePhoto + 1}`}
                fill
                unoptimized={currentImg.startsWith("/api/uploads/")}
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
              {images.length > 1 ? (
                <span className="absolute bottom-3 right-3 rounded-full bg-dark-bg/80 px-2.5 py-1 font-mono text-[10px] text-dark-ink backdrop-blur-sm">
                  {activePhoto + 1} / {images.length}
                </span>
              ) : null}
            </div>

            {images.length > 1 ? (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {images.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-surface transition-all ${
                      activePhoto === idx
                        ? "border-ink ring-2 ring-accent"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${service.title} thumbnail ${idx + 1}`}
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

          {/* Right — Full Description & Scope / Deliverables */}
          <div className="lg:col-span-6">
            <h2
              id="service-detail-title"
              className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
            >
              {service.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {service.summary}
            </p>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-meta text-ink-muted">SCOPE / DELIVERABLES</p>
              <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire(service.title);
                }}
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-xs font-semibold uppercase tracking-[0.06em] text-bg transition-colors hover:bg-ink/90"
              >
                <span>Inquire About This Service</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-12">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
              <Link
                href={`/${locale}/contact`}
                onClick={onClose}
                className="rounded-full border border-border bg-surface-elevated px-5 py-3 text-xs font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink"
              >
                Contact WTK
              </Link>
            </div>
          </div>
        </div>

        {/* Connected WTK Portfolio Showcase */}
        {relatedProjects.length > 0 ? (
          <div className="mt-9 border-t border-border pt-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-meta text-ink-muted">
                SELECTED PORTFOLIO — DELIVERED BY WTK
              </p>
              <span className="font-mono text-[11px] text-ink-muted">
                {relatedProjects.length}{" "}
                {relatedProjects.length > 1 ? "Projects" : "Project"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedProjects.map((project) => {
                const hasVideo = (project.videoUrls ?? []).length > 0;
                return (
                  <Link
                    key={project.id}
                    href={`/${locale}/work/${project.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-surface-elevated p-3 transition-all hover:-translate-y-0.5 hover:border-ink/40"
                  >
                    <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-xl bg-surface sm:w-36">
                      <EditorialImage
                        src={project.coverImageUrl}
                        alt={project.coverAlt || project.title}
                        fill
                        sizes="150px"
                        containerClassName="h-full w-full"
                        imageClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                      {hasVideo ? (
                        <span className="absolute left-1.5 top-1.5 z-10 inline-flex items-center gap-1 rounded-full bg-dark-bg/85 px-2 py-0.5 font-mono text-[9px] uppercase text-accent">
                          <Film className="h-2.5 w-2.5" />
                          <span>Video</span>
                        </span>
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                        {project.clientName}
                      </p>
                      <h3 className="mt-0.5 line-clamp-2 font-[family-name:var(--font-display)] text-base font-semibold leading-snug text-ink group-hover:underline">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}
      </motion.div>
    </motion.div>
  );
}

export function ServicesPageClient() {
  const pathname = usePathname();
  const locale: Locale = pathname?.startsWith("/id") ? "id" : DEFAULT_LOCALE;
  const services = useCmsServices();
  const projects = useCmsProjects();

  const [activePillar, setActivePillar] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<CmsService | null>(
    null
  );

  // Support deep links from Homepage cards (/services#creative-visual-production)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash || hash === "portfolio") return;
    const match = services.find((s) => getServiceSlug(s.title) === hash);
    if (match) {
      const timer = window.setTimeout(() => setSelectedService(match), 80);
      return () => window.clearTimeout(timer);
    }
  }, [services]);

  const visibleServices =
    activePillar === "all"
      ? services
      : services.filter((svc) => {
          const pillar = SERVICE_PILLARS.find((p) => p.id === activePillar);
          return pillar ? pillar.serviceCodes.includes(svc.indexCode) : true;
        });

  const activePillarInfo = SERVICE_PILLARS.find((p) => p.id === activePillar);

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
                    INTEGRATED CREATIVE &amp; PRODUCTION PARTNER
                  </span>
                </div>

                <h1 className="text-display-xl mt-7 max-w-[16ch] text-ink">
                  CREATIVE IDEAS. MEANINGFUL EXPERIENCES.
                </h1>

                <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <p className="text-editorial-lead text-ink lg:col-span-7">
                    Warna Timur Kreasindo is a creative production partner
                    specializing in visual communication, audiovisual
                    production, and brand experiences.
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary sm:text-base lg:col-span-5">
                    We combine creativity, technology, and strategic thinking to
                    transform ideas into impactful visual stories and meaningful
                    experiences. From concept development to final execution, we
                    bring ideas to life.
                  </p>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Creative Strategy · Visual Production · Digital Communication
                  · Brand Experiences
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
                    <span>All Capabilities</span>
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

                  {SERVICE_PILLARS.map((pillar) => {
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
                          {pillar.code.replace("PILLAR ", "")}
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

              {/* 03 — CLEAN, VISUAL-DRIVEN 8 SERVICE CARDS GRID */}
              <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
                {visibleServices.map((service, idx) => {
                  const pillar = getPillarForService(service.indexCode);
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
                      <button
                        type="button"
                        id={getServiceSlug(service.title)}
                        onClick={() => setSelectedService(service)}
                        data-cursor="EXPLORE"
                        className="group flex h-full w-full flex-col justify-between rounded-[28px] border border-border/80 bg-surface-elevated p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_24px_60px_-32px_rgba(23,23,23,0.2)] sm:p-5"
                      >
                        <div className="w-full">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-surface">
                            <Image
                              src={primaryImg}
                              alt={service.title}
                              fill
                              unoptimized={primaryImg.startsWith("/api/uploads/")}
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                            />
                            <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-ink">
                                {service.indexCode}
                              </span>
                              <span className="rounded-full bg-dark-bg/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-dark-ink backdrop-blur-sm">
                                {pillar.title}
                              </span>
                            </div>
                          </div>

                          <div className="px-1 pt-5">
                            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[26px]">
                              {service.title}
                            </h2>
                            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                              {service.summary}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 flex w-full items-center justify-between border-t border-border/70 px-1 pt-4">
                          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                            {service.deliverables.length} Deliverables ·{" "}
                            {relatedCount} Portfolio
                          </span>
                          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
                            <span>View Details</span>
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg text-ink transition-all duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-accent">
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </span>
                        </div>
                      </button>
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
                      PARTNER WITH WTK
                    </p>
                    <h2 className="text-display-l mt-4 text-dark-ink">
                      HAVE A PROJECT IN MIND?
                    </h2>
                    <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-dark-muted sm:text-lg">
                      Let&apos;s turn your ideas into something meaningful.
                      Whether you need creative development, visual production,
                      digital communication, or a complete brand experience, our
                      team is ready to bring your vision to life.
                    </p>
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/${locale}/contact`}
                        className="group inline-flex items-center gap-3 rounded-full bg-surface-elevated py-2.5 pl-6 pr-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:bg-accent active:scale-[0.98]"
                      >
                        <span>LET&apos;S WORK TOGETHER</span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-accent transition-transform duration-200 group-hover:translate-x-0.5">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => openInquiry()}
                        className="rounded-full border border-white/25 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.08em] text-dark-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        Quick Project Brief
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>

          {/* Service Detail Modal */}
          <AnimatePresence>
            {selectedService ? (
              <ServiceDetailModal
                service={selectedService}
                relatedProjects={getRelatedProjectsForService(
                  selectedService,
                  projects
                )}
                locale={locale}
                onClose={() => setSelectedService(null)}
                onInquire={(title) => openInquiry(title)}
              />
            ) : null}
          </AnimatePresence>
        </>
      )}
    </PageShell>
  );
}
