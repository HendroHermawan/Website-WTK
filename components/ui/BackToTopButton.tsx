"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(24);

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return;
    const onScroll = () => {
      setVisible(window.scrollY > 360);

      const wordmark = document.getElementById("wtk-footer-wordmark");
      if (wordmark) {
        const rect = wordmark.getBoundingClientRect();
        const visibleHeight = window.innerHeight - rect.top;
        if (visibleHeight > 0) {
          setBottomOffset(Math.round(visibleHeight + 20));
        } else {
          setBottomOffset(24);
        }
      } else {
        setBottomOffset(24);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isAdmin, pathname]);

  if (isAdmin) return null;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.92 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{ bottom: `${bottomOffset}px` }}
          className="group fixed right-6 z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink py-2 pl-4 pr-2 text-xs font-medium text-bg shadow-[0_12px_32px_-8px_rgba(23,23,23,0.45)] transition-colors hover:bg-accent hover:text-[#171717] active:scale-95"
        >
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.08em] sm:inline">
            Top
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[#171717] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#171717] group-hover:text-white">
            <ArrowUp className="h-4 w-4" />
          </span>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
