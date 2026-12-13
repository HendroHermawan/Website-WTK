"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { EditorialCursor } from "@/components/motion/EditorialCursor";
import { TopRouteLoader } from "@/components/motion/TopRouteLoader";
import { CmsLiveProvider } from "@/components/cms/CmsLiveProvider";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <CmsLiveProvider>
        <TopRouteLoader />
        <EditorialCursor />
        {children}
      </CmsLiveProvider>
    </MotionConfig>
  );
}
