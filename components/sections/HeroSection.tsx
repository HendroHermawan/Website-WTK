"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Film } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useCmsHomepage } from "@/components/cms/CmsLiveProvider";
import type { CmsHeroMediaItem } from "@/lib/cms/types";

interface HeroSectionProps {
  locale?: Locale;
  onOpenInquiry: () => void;
}

function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url);
}

export function HeroSection({
  locale = DEFAULT_LOCALE,
  onOpenInquiry,
}: HeroSectionProps) {
  const dict = getDictionary(locale);
  const hp = useCmsHomepage();
  const prefersReduced = useReducedMotion();

  const slides: CmsHeroMediaItem[] = useMemo(() => {
    if (hp.heroMedia && hp.heroMedia.length > 0) {
      return hp.heroMedia.map((item) => ({
        ...item,
        type: item.type === "video" || isVideoUrl(item.url) ? "video" : "image",
      }));
    }
    const fallbackUrl = hp.heroImageUrl || "/images/hero-editorial-wtk.jpg";
    return [
      {
        url: fallbackUrl,
        type: isVideoUrl(fallbackUrl) ? "video" : "image",
        alt: "PT Warna Timur Kreasindo Hero Visual",
      },
    ];
  }, [hp.heroMedia, hp.heroImageUrl]);

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex % slides.length;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    if (slides.length <= 1 || prefersReduced) return;
    // Photos advance every 6.5s; videos play up to 60s (or advance early via onEnded)
    const durationMs = activeSlide.type === "video" ? 60000 : 6500;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [slides.length, prefersReduced, safeIndex, activeSlide.type]);

  const headlineLines = [hp.heroHeadlineLine1, hp.heroHeadlineLine2].filter(
    Boolean
  );

  return (
    <section className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-dark-bg pt-[96px] pb-14 text-dark-ink md:min-h-[96vh] md:pb-20 lg:pb-24">
      {/* Full-Screen Edge-to-Edge Media Background (Photo Slideshow + Video Motion) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-dark-bg">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSlide.url}-${safeIndex}`}
            initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: prefersReduced ? 0.15 : 0.9, ease: "easeOut" },
              scale: { duration: prefersReduced ? 0 : 7, ease: "easeOut" },
            }}
            className="absolute inset-0 h-full w-full"
          >
            {activeSlide.type === "video" ? (
              <video
                src={activeSlide.url}
                autoPlay
                muted
                loop={slides.length <= 1}
                playsInline
                onEnded={() => {
                  if (slides.length > 1) {
                    setActiveIndex((prev) => (prev + 1) % slides.length);
                  }
                }}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <Image
                src={activeSlide.url}
                alt={activeSlide.alt || "PT Warna Timur Kreasindo Hero Visual"}
                fill
                priority
                unoptimized={activeSlide.url.startsWith("/api/uploads/")}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Editorial Scrim for Crisp Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/45 to-dark-bg/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark-bg/75 via-dark-bg/25 to-transparent"
        />
      </div>

      {/* Foreground Editorial Content */}
      <Container className="relative z-10 w-full">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-dark-bg/55 px-4 py-1.5 backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span className="text-meta text-dark-ink">
                {hp.heroEyebrow || dict.hero.eyebrow}
              </span>
            </motion.div>

            <h1 className="text-display-xl mt-6 text-dark-ink drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
              {headlineLines.map((line, index) => (
                <span key={line + index} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.08 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-editorial-lead mt-6 max-w-[48ch] text-dark-ink/85"
            >
              {hp.heroSubheadline || dict.hero.subheadline}
            </motion.p>

            {/* Pill CTA Group */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href={`/${locale}/services#portfolio`}
                className="group inline-flex items-center gap-3 rounded-full bg-surface-elevated py-2 pl-6 pr-2 text-sm font-semibold text-ink transition-all duration-200 hover:bg-accent active:scale-[0.98]"
              >
                <span>{dict.hero.primaryCta}</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-accent transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-dark-bg/45 px-6 py-3.5 text-sm font-medium text-dark-ink backdrop-blur-md transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <span>{dict.hero.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Right Bottom — Slide Switcher & Media Indicator */}
          <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
            {activeSlide.type === "video" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-dark-bg/55 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent backdrop-blur-md">
                <Film className="h-3 w-3" />
                <span>Motion Showreel</span>
              </span>
            ) : null}

            {slides.length > 1 ? (
              <div className="flex items-center gap-2 rounded-full border border-white/20 bg-dark-bg/55 px-3.5 py-2 backdrop-blur-md">
                <span className="mr-1 font-mono text-[11px] text-dark-ink/80">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>
                {slides.map((s, idx) => (
                  <button
                    key={`${s.url}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === safeIndex
                        ? "w-7 bg-accent"
                        : "w-2 bg-white/40 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
