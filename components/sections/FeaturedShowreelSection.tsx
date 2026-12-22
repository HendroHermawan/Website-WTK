"use client";

import Link from "next/link";
import { ArrowUpRight, Film } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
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

interface FeaturedShowreelSectionProps {
  locale?: Locale;
  compact?: boolean;
}

export function FeaturedShowreelSection({
  locale = DEFAULT_LOCALE,
  compact = false,
}: FeaturedShowreelSectionProps) {
  const hp = useCmsHomepage();
  const projects = useCmsProjects();

  const seenUrls = new Set<string>();
  const entries: {
    url: string;
    ytId: string | null;
    title: string;
    client: string;
    slug: string | null;
  }[] = [];

  for (const v of hp.showreelVideos ?? []) {
    const clean = v.url.trim();
    if (!clean || seenUrls.has(clean)) continue;
    seenUrls.add(clean);
    entries.push({
      url: clean,
      ytId: extractYouTubeId(clean),
      title: v.title,
      client: v.client || "PT Warna Timur Kreasindo",
      slug: null,
    });
  }

  for (const project of projects) {
    for (const rawUrl of project.videoUrls ?? []) {
      const clean = rawUrl.trim();
      if (!clean || seenUrls.has(clean)) continue;
      seenUrls.add(clean);
      entries.push({
        url: clean,
        ytId: extractYouTubeId(clean),
        title: project.title,
        client: project.clientName,
        slug: project.slug,
      });
    }
  }

  const uploadedVideos = (hp.heroMedia ?? []).filter(
    (m) => m.type === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(m.url)
  );

  if (entries.length === 0 && uploadedVideos.length === 0) {
    return null;
  }

  return (
    <section
      id="showreel"
      className={`scroll-mt-24 border-t border-dark-border bg-dark-bg text-dark-ink ${
        compact ? "py-16 md:py-24" : "py-20 md:py-28 lg:py-32"
      }`}
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1">
                <Film className="h-3.5 w-3.5 text-accent" />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                  {locale === "id"
                    ? "SHOWREEL PILIHAN & PRODUKSI FILM"
                    : "FEATURED SHOWREEL & FILM PRODUCTION"}
                </span>
              </div>
              <h2 className="text-display-l mt-4 text-dark-ink">
                {hp.showreelHeadline || "FILM, MOTION & SHOWREEL."}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-sm leading-relaxed text-dark-muted sm:text-base">
                {hp.showreelDescription ||
                  (locale === "id"
                    ? "Kumpulan produksi corporate film, brand activation, event opener, dan motion visual yang dikerjakan oleh PT Warna Timur Kreasindo."
                    : "Selected corporate films, commercial campaigns, brand activations, and motion visual productions crafted by PT Warna Timur Kreasindo.")}
              </p>
            </div>
          </div>
        </Reveal>

        {/* YouTube Video Grid */}
        {entries.length > 0 ? (
          <div
            className={`mt-12 grid grid-cols-1 gap-7 ${
              entries.length > 1 ? "lg:grid-cols-2" : ""
            }`}
          >
            {entries.map((item, idx) => (
              <Reveal key={`${item.url}-${idx}`} delay={0.05 * idx}>
                <div className="overflow-hidden rounded-[24px] border border-dark-border bg-dark-surface">
                  {item.ytId ? (
                    <div className="relative aspect-video w-full bg-black">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${item.ytId}?rel=0`}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-[10px] uppercase tracking-[0.06em] text-dark-muted">
                        {item.client}
                      </p>
                      {item.slug ? (
                        <Link
                          href={`/${locale}/work/${item.slug}`}
                          className="mt-0.5 block truncate font-[family-name:var(--font-display)] text-lg font-semibold text-dark-ink hover:text-accent"
                        >
                          {item.title}
                        </Link>
                      ) : (
                        <p className="mt-0.5 truncate font-[family-name:var(--font-display)] text-lg font-semibold text-dark-ink">
                          {item.title}
                        </p>
                      )}
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dark-border px-3.5 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          /* Fallback to uploaded Studio Motion Reel if no YouTube links yet */
          <div className="mt-12 grid grid-cols-1 gap-7">
            {uploadedVideos.map((vid, idx) => (
              <div
                key={`${vid.url}-${idx}`}
                className="overflow-hidden rounded-[24px] border border-dark-border bg-black"
              >
                <div className="relative aspect-video w-full">
                  <video
                    src={vid.url}
                    controls
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
