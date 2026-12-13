"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import type { JournalArticle } from "@/data/homepage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { useCmsJournal } from "@/components/cms/CmsLiveProvider";

interface FeaturedJournalSectionProps {
  locale?: Locale;
}

export function FeaturedJournalSection({
  locale = DEFAULT_LOCALE,
}: FeaturedJournalSectionProps) {
  const dict = getDictionary(locale);
  const liveJournal = useCmsJournal();
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );

  const articles: JournalArticle[] = liveJournal.map((a) => ({
    id: a.id,
    index: a.indexCode,
    category: a.category,
    date: a.publishedLabel || "2026",
    readTime: a.readTime,
    title: a.title,
    excerpt: a.excerpt,
    body: a.body,
    image: a.coverImageUrl,
    imageAlt: a.coverAlt || a.title,
  }));

  const [featured, ...secondary] = articles;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    if (activeArticle) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeArticle]);

  return (
    <section
      id="journal"
      className="scroll-mt-24 border-t border-border/80 py-20 md:py-28 lg:py-36"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-meta text-ink-muted">{dict.journal.eyebrow}</p>
              <h2 className="text-display-l mt-3 text-ink">
                {dict.journal.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary">
                {dict.journal.description}
              </p>
            </div>

            <Link
              href="/journal"
              className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-ink/20 bg-surface-elevated py-2 pl-5 pr-2 text-xs font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink"
            >
              <span>{dict.journal.viewAll}</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-accent transition-transform group-hover:rotate-12">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </Reveal>

        {/* Editorial Magazine Layout — 1 Large Feature + 2 Stacked Articles */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {featured ? (
            <Reveal className="lg:col-span-7">
              <article
                onClick={() => setActiveArticle(featured)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveArticle(featured);
                  }
                }}
                tabIndex={0}
                role="button"
                data-cursor="Read"
                className="group flex h-full cursor-pointer flex-col rounded-[28px] border border-border/80 bg-surface-elevated p-5 transition-all hover:border-ink/40 focus-visible:outline-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-surface">
                  <EditorialImage
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    containerClassName="h-full w-full"
                    imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                    {featured.category}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  <span>{featured.date}</span>
                  <span>{featured.readTime}</span>
                </div>

                <h3 className="mt-3 px-1 font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug tracking-[-0.025em] text-ink transition-colors group-hover:text-ink-secondary sm:text-3xl">
                  {featured.title}
                </h3>

                <p className="mt-3 px-1 text-sm leading-relaxed text-ink-secondary">
                  {featured.excerpt}
                </p>

                <div className="mt-auto px-1 pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors group-hover:bg-ink group-hover:text-accent">
                    <span>{dict.journal.readLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ) : null}

          <div className="flex flex-col gap-8 lg:col-span-5">
            {secondary.map((article, idx) => (
              <Reveal key={article.id} delay={0.08 * (idx + 1)} className="flex-1">
                <article
                  onClick={() => setActiveArticle(article)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveArticle(article);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  data-cursor="Read"
                  className="group flex h-full cursor-pointer flex-col justify-between rounded-[26px] border border-border/80 bg-surface-elevated p-5 transition-all hover:border-ink/40 focus-visible:outline-none sm:flex-row sm:items-center sm:gap-5"
                >
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[18px] bg-surface sm:aspect-square sm:w-36">
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 144px"
                      containerClassName="h-full w-full"
                      imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col sm:mt-0">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                      <span>{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-ink-secondary">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                      {article.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink">
                      <span>{dict.journal.readLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>

      {/* Editorial Article Preview Modal */}
      <AnimatePresence>
        {activeArticle ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-ink/60 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-bg text-ink shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-bg/95 px-6 py-4 backdrop-blur-sm sm:px-8">
                <span className="text-meta text-ink-muted">
                  {activeArticle.category} • {activeArticle.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close journal article preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <p className="text-meta text-ink-muted">{activeArticle.date}</p>
                <h3
                  id="journal-modal-title"
                  className="text-editorial-h2 mt-3 text-ink"
                >
                  {activeArticle.title}
                </h3>

                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-[22px] bg-surface">
                  <Image
                    src={activeArticle.image}
                    alt={activeArticle.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>

                <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-secondary">
                  {activeArticle.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  {dict.journal.modalNote}
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
