"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DEMO_SITE_SETTINGS } from "@/lib/cms/demo-data";
import type { CmsSiteSettings } from "@/lib/cms/types";

const CmsSettingsContext = createContext<CmsSiteSettings>(DEMO_SITE_SETTINGS);

export function CmsLiveProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<CmsSiteSettings>(DEMO_SITE_SETTINGS);

  useEffect(() => {
    let active = true;
    fetch("/api/cms/public", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.settings) {
          setSettings(data.settings);
        }
      })
      .catch(() => {
        // Keep static defaults cleanly on offline/error
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <CmsSettingsContext.Provider value={settings}>
      {children}
    </CmsSettingsContext.Provider>
  );
}

export function useCmsSettings(): CmsSiteSettings {
  return useContext(CmsSettingsContext);
}
