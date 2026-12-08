"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/motion/EditorialImage";
import type { JournalArticle } from "@/data/homepage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface FeaturedJournalSectionProps {
  locale?: Locale;
}

export function FeaturedJournalSection({
  locale = DEFAULT_LOCALE,
}: FeaturedJournalSectionProps) {
  const dict = getDictionary(locale);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );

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
      className="scroll-mt-24 border-t border-border py-20 md:py-28 lg:py-36"
    >
      <Container>
        <Reveal>
          <SectionHeader
            indexLabel={dict.journal.indexLabel}
            title={dict.journal.title}
            description={dict.journal.description}
            action={
              <span className="text-meta text-ink-muted">
                {dict.journal.actionLabel}
              </span>
            }
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3 lg:mt-16">
          {dict.journal.articles.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 0.08}>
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
                aria-label={`${dict.journal.readLabel}: ${article.title}`}
                className="group flex h-full cursor-pointer flex-col focus-visible:outline-none"
              >
                <div className="aspect-[4/3] w-full">
                  <EditorialImage
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    containerClassName="h-full w-full"
                    imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                </div>

                <div className="editorial-rule-hover mt-5 flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-4 text-xl font-medium leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {article.excerpt}
                </p>

                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors group-hover:text-accent">
                    <span>{dict.journal.readLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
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
              className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto bg-bg text-ink shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-bg/95 px-6 py-4 backdrop-blur-sm sm:px-8">
                <span className="text-meta text-ink-muted">
                  {activeArticle.category} • {activeArticle.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close journal article preview"
                  className="inline-flex h-9 w-9 items-center justify-center border border-border text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <p className="text-meta text-ink-muted">{activeArticle.date}</p>
                <h3
                  id="journal-modal-title"
                  className="mt-3 text-editorial-h2 text-ink"
                >
                  {activeArticle.title}
                </h3>

                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden bg-surface">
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
