"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

interface SubtleParallaxProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function SubtleParallax({
  children,
  className = "",
  offset = 24,
}: SubtleParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="h-full w-full scale-[1.06] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
