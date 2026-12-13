"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Film } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import {
  useCmsHomepage,
  useCmsProjects,
} from "@/components/cms/CmsLiveProvider";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      return parsed.pathname.slice(1).split("/")[0] || null;
    }
    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      if (parsed.pathname === "/watch") {
        return parsed.searchParams.get("v");
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/")[2] || null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/")[2] || null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function ShowreelPageClient() {
  const pathname = usePathname();
  const locale: Locale = pathname?.startsWith("/id") ? "id" : DEFAULT_LOCALE;
  const hp = useCmsHomepage();
  const projects = useCmsProjects();

  const heroVideos = (hp.heroMedia ?? []).filter(
    (m) => m.type === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(m.url)
  );

  const standaloneYouTube = (hp.showreelVideos ?? []).map((v, idx) => ({
    url: v.url,
    ytId: extractYouTubeId(v.url),
    projectTitle: v.title,
    clientName: v.client || "PT Warna Timur Kreasindo",
    slug: null as string | null,
    key: `showreel-${idx}-${v.url}`,
  }));

  const projectYouTube = projects.flatMap((project) =>
    (project.videoUrls ?? []).map((url, idx) => ({
      url,
      ytId: extractYouTubeId(url),
      projectTitle: project.title,
      clientName: project.clientName,
      slug: project.slug as string | null,
      key: `${project.id}-${idx}`,
    }))
  );

  const youtubeEntries = [...standaloneYouTube, ...projectYouTube];

  return (
    <PageShell locale={locale}>
      {({ openInquiry }) => (
        <>
          {/* Dark Cinema Showreel Header & Reels */}
          <section className="bg-dark-bg pt-[128px] pb-24 text-dark-ink md:pt-[152px] md:pb-32">
            <Container>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5">
                  <Film className="h-3.5 w-3.5 text-accent" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                    WTK SHOWREEL &amp; MOTION ARCHIVE
                  </span>
                </div>
                <h1 className="text-display-xl mt-7 text-dark-ink">
                  {locale === "id"
                    ? "FILM, MOTION & SHOWREEL."
                    : "FILM, MOTION & SHOWREEL."}
                </h1>
                <p className="text-editorial-lead mt-6 max-w-[54ch] text-dark-muted">
                  {locale === "id"
                    ? "Kumpulan produksi corporate film, brand activation, event opener, dan motion visual yang dikerjakan oleh PT Warna Timur Kreasindo."
                    : "A curated reel of corporate films, brand activations, event openers, and motion visual productions by PT Warna Timur Kreasindo."}
                </p>
              </Reveal>

              {/* Featured Uploaded Motion Reels */}
              {heroVideos.length > 0 ? (
                <div className="mt-14 space-y-8">
                  <div className="flex items-center justify-between border-b border-dark-border pb-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-dark-muted">
                      01 / STUDIO MOTION REEL
                    </p>
                    <span className="font-mono text-[11px] text-accent">
                      {String(heroVideos.length).padStart(2, "0")} REEL
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                    {heroVideos.map((vid, idx) => (
                      <div
                        key={`${vid.url}-${idx}`}
                        className="overflow-hidden rounded-[28px] border border-dark-border bg-black"
                      >
                        <div className="relative aspect-video w-full">
                          <video
                            src={vid.url}
                            controls
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* YouTube Film & Project Video Archive */}
              <div className="mt-16 space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-border pb-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-dark-muted">
                    02 / YOUTUBE FILM &amp; VIDEO PORTFOLIO
                  </p>
                  <span className="font-mono text-[11px] text-accent">
                    {String(youtubeEntries.length).padStart(2, "0")} VIDEOS
                  </span>
                </div>

                {youtubeEntries.length > 0 ? (
                  <div
                    className={`grid grid-cols-1 gap-8 ${
                      youtubeEntries.length > 1 ? "lg:grid-cols-2" : ""
                    }`}
                  >
                    {youtubeEntries.map((item) => (
                      <div
                        key={item.key}
                        className="overflow-hidden rounded-[24px] border border-dark-border bg-dark-surface"
                      >
                        {item.ytId ? (
                          <div className="relative aspect-video w-full bg-black">
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${item.ytId}?rel=0`}
                              title={item.projectTitle}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="h-full w-full border-0"
                            />
                          </div>
                        ) : null}
                        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-dark-muted">
                              {item.clientName}
                            </p>
                            {item.slug ? (
                              <Link
                                href={`/${locale}/work/${item.slug}`}
                                className="mt-0.5 block font-[family-name:var(--font-display)] text-lg font-semibold text-dark-ink hover:text-accent"
                              >
                                {item.projectTitle}
                              </Link>
                            ) : (
                              <p className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold text-dark-ink">
                                {item.projectTitle}
                              </p>
                            )}
                          </div>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-dark-border px-3.5 py-1.5 text-xs font-medium text-accent hover:border-accent"
                          >
                            <span>YouTube</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[24px] border border-dark-border bg-dark-surface/60 p-8 text-center">
                    <p className="text-sm text-dark-muted">
                      {locale === "id"
                        ? "Belum ada link video YouTube yang ditambahkan. Tambahkan link YouTube melalui halaman /admin pada proyek Portofolio."
                        : "No YouTube video links added yet. Add YouTube links from /admin under any Portfolio project."}
                    </p>
                  </div>
                )}
              </div>
            </Container>
          </section>

          <ContactCtaSection
            locale={locale}
            onOpenInquiry={() => openInquiry("Videography")}
          />
        </>
      )}
    </PageShell>
  );
}
