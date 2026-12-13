"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Film } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import {
  useCmsHomepage,
  useCmsServices,
  useCmsProjects,
} from "@/components/cms/CmsLiveProvider";
import type { ProjectCategory } from "@/data/projects";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import type { CmsProject, CmsService } from "@/lib/cms/types";

const SERVICE_CATEGORY_MAP: Record<string, ProjectCategory[]> = {
  "01": ["Branding & Identity", "Corporate Communication"],
  "02": ["Editorial & Publication", "Corporate Communication"],
  "03": ["Photography"],
  "04": ["Videography"],
  "05": ["Branding & Identity", "Corporate Communication"],
  "06": ["Digital Campaign", "Videography"],
};

function getRelatedProjectsForService(
  service: CmsService,
  projects: CmsProject[]
): CmsProject[] {
  const mapped = SERVICE_CATEGORY_MAP[service.indexCode];
  if (!mapped || mapped.length === 0) return projects;
  const matched = projects.filter((p) => mapped.includes(p.category));
  return matched.length > 0 ? matched : projects.slice(0, 2);
}

function ServiceGalleryCard({
  service,
  relatedProjects,
  locale,
  reverse,
  onInquire,
}: {
  service: CmsService;
  relatedProjects: CmsProject[];
  locale: Locale;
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
      className="scroll-mt-28 space-y-8 rounded-[30px] border border-border bg-surface-elevated p-6 md:p-8"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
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
            <span>
              {locale === "id"
                ? `Diskusikan ${service.title}`
                : `Inquire about ${service.title}`}
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-12">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Direct Related Portfolio Strip for this Service */}
      {relatedProjects.length > 0 ? (
        <div className="border-t border-border/80 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-meta text-ink-muted">
              {locale === "id"
                ? `PORTOFOLIO TERKAIT — ${service.title.toUpperCase()}`
                : `PORTFOLIO & DELIVERED WORK — ${service.title.toUpperCase()}`}
            </p>
            <span className="font-mono text-[11px] text-ink-muted">
              {relatedProjects.length}{" "}
              {locale === "id" ? "Proyek" : "Projects"}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedProjects.map((project) => {
              const hasVideo = (project.videoUrls ?? []).length > 0;
              return (
                <Link
                  key={project.id}
                  href={`/${locale}/work/${project.slug}`}
                  data-cursor={locale === "id" ? "LIHAT" : "VIEW"}
                  className="group flex flex-col gap-4 rounded-[22px] border border-border/80 bg-bg p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/40 sm:flex-row sm:items-center"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl bg-surface sm:w-44">
                    <EditorialImage
                      src={project.coverImageUrl}
                      alt={project.coverAlt || project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      containerClassName="h-full w-full"
                      imageClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    {hasVideo ? (
                      <span className="absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-dark-bg/85 px-2 py-0.5 font-mono text-[9px] uppercase text-accent">
                        <Film className="h-2.5 w-2.5" />
                        <span>Video</span>
                      </span>
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                      <span className="truncate">{project.clientName}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-[-0.02em] text-ink group-hover:underline">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>
                  </div>
                  <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-accent sm:inline-flex">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ServicesPageClient() {
  const pathname = usePathname();
  const locale: Locale = pathname?.startsWith("/id") ? "id" : DEFAULT_LOCALE;
  const services = useCmsServices();
  const projects = useCmsProjects();
  const hp = useCmsHomepage();

  // "all" shows every service with its related portfolio; selecting a service focuses directly on it + its portfolio
  const [selectedServiceId, setSelectedServiceId] = useState<string>("all");

  const visibleServices =
    selectedServiceId === "all"
      ? services
      : services.filter((s) => s.id === selectedServiceId);

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <>
          <section className="pt-[118px] pb-20 md:pt-[142px] md:pb-28">
            <Container>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/25" />
                  <span className="text-meta text-ink-secondary">
                    {locale === "id"
                      ? "LAYANAN & PORTOFOLIO — 6 BIDANG UTAMA WTK"
                      : "SERVICES & PORTFOLIO — SIX CORE DISCIPLINES"}
                  </span>
                </div>
                <h1 className="text-display-xl mt-7 text-ink">
                  {hp.servicesHeadline || "WHAT WE CREATE."}
                </h1>
                <p className="text-editorial-lead mt-6 max-w-[56ch] text-ink-secondary">
                  {hp.servicesDescription ||
                    (locale === "id"
                      ? "Pilih bidang layanan di bawah untuk langsung melihat kapabilitas, galeri visual, serta portofolio pekerjaan yang telah kami tangani."
                      : "Select any creative discipline below to immediately explore our capabilities, visual gallery, and delivered portfolio work.")}
                </p>
              </Reveal>

              {/* Interactive Service Selector Bar */}
              <div
                id="portfolio"
                className="scroll-mt-24 mt-10 flex flex-wrap items-center gap-2 border-y border-border py-4"
                role="tablist"
                aria-label="Pilih jenis layanan"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedServiceId === "all"}
                  onClick={() => setSelectedServiceId("all")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors active:scale-[0.98] ${
                    selectedServiceId === "all"
                      ? "bg-ink text-bg"
                      : "border border-border bg-surface-elevated text-ink-secondary hover:border-ink hover:text-ink"
                  }`}
                >
                  <span>{locale === "id" ? "Semua Layanan" : "All Services"}</span>
                  <span
                    className={
                      selectedServiceId === "all"
                        ? "text-accent"
                        : "text-ink-muted"
                    }
                  >
                    ({services.length})
                  </span>
                </button>

                {services.map((svc) => {
                  const isActive = selectedServiceId === svc.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedServiceId(svc.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors active:scale-[0.98] ${
                        isActive
                          ? "bg-ink text-bg"
                          : "border border-border bg-surface-elevated text-ink-secondary hover:border-ink hover:text-ink"
                      }`}
                    >
                      <span
                        className={isActive ? "text-accent" : "text-ink-muted"}
                      >
                        {svc.indexCode}
                      </span>
                      <span>{svc.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Service Showcase + Instant Related Portfolio */}
              <div className="mt-12 space-y-10">
                {visibleServices.map((service, idx) => (
                  <Reveal key={service.id} delay={0.04 * idx}>
                    <ServiceGalleryCard
                      service={service}
                      relatedProjects={getRelatedProjectsForService(
                        service,
                        projects
                      )}
                      locale={locale}
                      reverse={idx % 2 === 1}
                      onInquire={(title) => openInquiry(title)}
                    />
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>

          <CreativeApproachSection locale={locale} />
          <ContactCtaSection
            locale={locale}
            onOpenInquiry={() => openInquiry()}
          />
        </>
      )}
    </PageShell>
  );
}
