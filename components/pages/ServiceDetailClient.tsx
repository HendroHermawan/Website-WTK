"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Film,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { FeaturedShowreelSection } from "@/components/sections/FeaturedShowreelSection";
import {
  useCmsServices,
  useCmsProjects,
} from "@/components/cms/CmsLiveProvider";
import {
  getLocalizedPillar,
  getPillarForService,
  getRelatedProjectsForService,
  getServiceSlug,
} from "@/lib/cms/services-pillars";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import type { CmsService } from "@/lib/cms/types";

interface ServiceDetailClientProps {
  initialService: CmsService;
  locale?: Locale;
}

export function ServiceDetailClient({
  initialService,
  locale: localeProp,
}: ServiceDetailClientProps) {
  const pathname = usePathname();
  const locale: Locale =
    localeProp ?? (pathname?.startsWith("/id") ? "id" : DEFAULT_LOCALE);

  const liveServices = useCmsServices();
  const projects = useCmsProjects();

  const currentIdx = liveServices.findIndex(
    (s) =>
      s.id === initialService.id ||
      s.indexCode === initialService.indexCode ||
      getServiceSlug(s.title) === getServiceSlug(initialService.title)
  );
  const service = currentIdx >= 0 ? liveServices[currentIdx] : initialService;
  const prevService =
    liveServices.length > 1
      ? liveServices[
          (currentIdx - 1 + liveServices.length) % liveServices.length
        ]
      : null;
  const nextService =
    liveServices.length > 1
      ? liveServices[(currentIdx + 1) % liveServices.length]
      : null;

  const isId = locale === "id";
  const pillar = getLocalizedPillar(
    getPillarForService(service.indexCode),
    locale
  );
  const relatedProjects = getRelatedProjectsForService(service, projects);

  const images =
    service.images && service.images.length > 0
      ? service.images
      : ["/images/wtk/portfolio/bni-backdrop.jpg"];
  const [activePhoto, setActivePhoto] = useState(0);
  const currentImg = images[activePhoto % images.length] ?? images[0];

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <article>
          {/* 01 — SERVICE HEADER & OVERVIEW */}
          <section className="pt-[118px] pb-16 md:pt-[142px] md:pb-24">
            <Container>
              {/* Top Breadcrumb Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
                <Link
                  href={`/${locale}/services`}
                  className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>
                    {isId ? "Kembali ke Semua Layanan" : "Back to All Services"}
                  </span>
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-semibold text-ink">
                    {service.indexCode} / 08
                  </span>
                  <span className="rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-secondary">
                    {pillar.code} · {pillar.title}
                  </span>
                </div>
              </div>

              {/* Service Title & Full Description */}
              <Reveal>
                <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <p className="text-meta text-ink-muted">
                      {isId ? "KAPABILITAS LAYANAN" : "SERVICE CAPABILITY"} —{" "}
                      {pillar.title.toUpperCase()}
                    </p>
                    <h1 className="text-display-xl mt-4 text-ink">
                      {service.title}
                    </h1>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-editorial-lead text-ink-secondary">
                      {service.summary}
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* High-Quality Visual Showcase Gallery */}
              <Reveal delay={0.08} className="mt-12">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-surface lg:aspect-[21/10]">
                  <Image
                    src={currentImg}
                    alt={`${service.title} — showcase ${(activePhoto % images.length) + 1}`}
                    fill
                    priority
                    unoptimized={currentImg.startsWith("/api/uploads/")}
                    sizes="(max-width: 1024px) 100vw, 1344px"
                    className="object-cover"
                  />
                  {images.length > 1 ? (
                    <span className="absolute bottom-4 right-4 rounded-full bg-dark-bg/80 px-3 py-1 font-mono text-[11px] text-dark-ink backdrop-blur-sm">
                      {(activePhoto % images.length) + 1} / {images.length}
                    </span>
                  ) : null}
                </div>

                {images.length > 1 ? (
                  <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-6">
                    {images.map((imgUrl, idx) => (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setActivePhoto(idx)}
                        aria-label={`View visual ${idx + 1} for ${service.title}`}
                        className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 bg-surface transition-all ${
                          activePhoto % images.length === idx
                            ? "border-ink ring-2 ring-accent"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={imgUrl}
                          alt={`${service.title} thumbnail ${idx + 1}`}
                          fill
                          unoptimized={imgUrl.startsWith("/api/uploads/")}
                          sizes="160px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </Reveal>
            </Container>
          </section>

          {/* 02 — COMPLETE SCOPE / DELIVERABLES */}
          <section className="border-t border-border bg-surface/50 py-16 md:py-24">
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-meta text-ink-muted">
                      {isId
                        ? "01 / LINGKUP & HASIL KERJA"
                        : "01 / SCOPE & DELIVERABLES"}
                    </p>
                    <h2 className="text-editorial-h2 mt-3 text-ink">
                      {isId ? "Apa yang Kami Hasilkan." : "What We Deliver."}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {isId
                        ? "Arahan kreatif terpadu, disiplin produksi, dan eksekusi menyeluruh yang dirancang sesuai tujuan perusahaan dan merek Anda."
                        : "Integrated creative direction, production discipline, and end-to-end execution tailored to corporate and brand objectives."}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {service.deliverables.map((item, idx) => (
                        <div
                          key={`${item}-${idx}`}
                          className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface-elevated p-4 transition-colors hover:border-ink/40"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-sm font-medium leading-snug text-ink">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>

          {/* 03 — RELEVANT WTK PORTFOLIO PROJECTS */}
          <section className="border-t border-border py-16 md:py-24">
            <Container>
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
                  <div>
                    <p className="text-meta text-ink-muted">
                      {isId
                        ? "02 / PORTOFOLIO WTK TERKAIT"
                        : "02 / RELEVANT WTK PORTFOLIO"}
                    </p>
                    <h2 className="text-editorial-h2 mt-3 text-ink">
                      {isId
                        ? "Karya Pilihan di Bidang Ini."
                        : "Selected Work in This Capability."}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {String(relatedProjects.length).padStart(2, "0")}{" "}
                    {isId
                      ? "PROYEK"
                      : relatedProjects.length > 1
                      ? "PROJECTS"
                      : "PROJECT"}
                  </span>
                </div>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
                {relatedProjects.map((project, idx) => {
                  const hasVideo = (project.videoUrls ?? []).length > 0;
                  return (
                    <Reveal key={project.id} delay={0.05 * idx}>
                      <Link
                        href={`/${locale}/work/${project.slug}`}
                        data-cursor="VIEW"
                        className="group block overflow-hidden rounded-[26px] border border-border/80 bg-surface-elevated p-4 transition-all duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_24px_60px_-32px_rgba(23,23,23,0.18)]"
                      >
                        <div className="relative overflow-hidden rounded-[18px] bg-surface">
                          <EditorialImage
                            src={project.coverImageUrl}
                            alt={project.coverAlt || project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            containerClassName="aspect-[16/10] w-full"
                            imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                              {project.category}
                            </span>
                            {hasVideo ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-dark-bg/85 px-2.5 py-1 font-mono text-[10px] uppercase text-accent backdrop-blur-sm">
                                <Film className="h-3 w-3" />
                                <span>Video</span>
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="mt-5 px-1 pb-1">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                            <span>{project.clientName}</span>
                            <span>{project.year}</span>
                          </div>
                          <div className="mt-2 flex items-start justify-between gap-4">
                            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-ink group-hover:underline">
                              {project.title}
                            </h3>
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-ink transition-all duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-accent">
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          </div>
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                            {project.summary}
                          </p>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </Container>
          </section>

          {/* 03B — SHOWREEL EMBED FOR VIDEO & COMMERCIAL SERVICES (02 & 05) */}
          {service.indexCode === "02" || service.indexCode === "05" ? (
            <FeaturedShowreelSection locale={locale} compact />
          ) : null}

          {/* 04 — COMMERCIAL CTA */}
          <section className="py-12 md:py-20">
            <Container>
              <Reveal>
                <div className="overflow-hidden rounded-[34px] border border-dark-border bg-dark-bg px-6 py-14 text-dark-ink sm:px-12 md:py-20 lg:px-16">
                  <div className="max-w-3xl">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                      {isId ? "MULAI BERSAMA WTK" : "START WITH WTK"} —{" "}
                      {service.title.toUpperCase()}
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
                        className="group inline-flex items-center gap-3 rounded-full bg-surface-elevated py-2.5 pl-6 pr-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:bg-accent active:scale-[0.98]"
                      >
                        <span>
                          {isId
                            ? "MARI BEKERJA SAMA"
                            : "LET'S WORK TOGETHER"}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-accent transition-transform duration-200 group-hover:translate-x-0.5">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => openInquiry(service.title)}
                        className="rounded-full border border-white/25 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.08em] text-dark-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        {isId
                          ? `Diskusikan ${service.title}`
                          : `Inquire About ${service.title}`}
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>

          {/* 05 — PREV / NEXT SERVICE NAVIGATION */}
          {prevService && nextService ? (
            <section className="border-t border-border py-12 md:py-16">
              <Container>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Link
                    href={`/${locale}/services/${getServiceSlug(prevService.title, prevService.indexCode)}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface-elevated p-5 transition-colors hover:border-ink"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                        ←{" "}
                        {isId ? "Layanan Sebelumnya" : "Previous Capability"} (
                        {prevService.indexCode})
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
                        {prevService.title}
                      </p>
                    </div>
                    <ArrowLeft className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-x-1 group-hover:text-ink" />
                  </Link>

                  <Link
                    href={`/${locale}/services/${getServiceSlug(nextService.title, nextService.indexCode)}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface-elevated p-5 text-right transition-colors hover:border-ink"
                  >
                    <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                    <div className="ml-auto">
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                        {isId ? "Layanan Berikutnya" : "Next Capability"} (
                        {nextService.indexCode}) →
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
                        {nextService.title}
                      </p>
                    </div>
                  </Link>
                </div>
              </Container>
            </section>
          ) : null}
        </article>
      )}
    </PageShell>
  );
}
