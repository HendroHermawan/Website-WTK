"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function EditorialCursor() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.45 });

  // Reset cursor label on route change so pill never gets stuck across navigations
  useEffect(() => {
    const frameId = requestAnimationFrame(() => setLabel(null));
    return () => cancelAnimationFrame(frameId);
  }, [pathname]);

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const frameId = requestAnimationFrame(() => setEnabled(true));

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorHost) {
        setLabel(cursorHost.getAttribute("data-cursor"));
      } else {
        setLabel(null);
      }
    };

    const handlePointerDown = () => {
      setLabel(null);
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReduced, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: label ? 1 : 0.9,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden -translate-x-1/2 -translate-y-1/2 lg:block"
    >
      {label ? (
        <div className="flex items-center justify-center bg-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bg shadow-sm">
          {label}
        </div>
      ) : (
        <div className="h-5 w-5 rounded-full border border-ink/35 transition-transform duration-200" />
      )}
    </motion.div>
  );
}
