"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEMO_SITE_SETTINGS,
  DEMO_PROJECTS,
  DEMO_JOURNAL,
} from "@/lib/cms/demo-data";
import type {
  CmsSiteSettings,
  CmsProject,
  CmsJournalArticle,
} from "@/lib/cms/types";

interface CmsLiveState {
  settings: CmsSiteSettings;
  projects: CmsProject[];
  journal: CmsJournalArticle[];
  loaded: boolean;
}

const DEFAULT_STATE: CmsLiveState = {
  settings: DEMO_SITE_SETTINGS,
  projects: DEMO_PROJECTS,
  journal: DEMO_JOURNAL,
  loaded: false,
};

const CmsLiveContext = createContext<CmsLiveState>(DEFAULT_STATE);

export function CmsLiveProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CmsLiveState>(DEFAULT_STATE);

  useEffect(() => {
    let active = true;
    fetch("/api/cms/public", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setState({
          settings: data.settings ?? DEMO_SITE_SETTINGS,
          projects:
            Array.isArray(data.projects) && data.projects.length > 0
              ? data.projects
              : DEMO_PROJECTS,
          journal:
            Array.isArray(data.journal) && data.journal.length > 0
              ? data.journal
              : DEMO_JOURNAL,
          loaded: true,
        });
      })
      .catch(() => {
        // Keep static defaults cleanly on offline/error
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <CmsLiveContext.Provider value={state}>{children}</CmsLiveContext.Provider>
  );
}

export function useCmsSettings(): CmsSiteSettings {
  return useContext(CmsLiveContext).settings;
}

export function useCmsProjects(): CmsProject[] {
  return useContext(CmsLiveContext).projects;
}

export function useCmsJournal(): CmsJournalArticle[] {
  return useContext(CmsLiveContext).journal;
}
