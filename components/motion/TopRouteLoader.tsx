"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function TopRouteLoader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const startFrame = requestAnimationFrame(() => setAnimating(true));
    const timer = setTimeout(() => setAnimating(false), 520);
    return () => {
      cancelAnimationFrame(startFrame);
      clearTimeout(timer);
    };
  }, [pathname, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {animating ? (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent"
        />
      ) : null}
    </AnimatePresence>
  );
}
