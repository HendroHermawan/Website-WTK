import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import {
  DEMO_PROJECTS,
  DEMO_SERVICES,
  DEMO_JOURNAL,
  DEMO_SITE_SETTINGS,
  DEMO_MEDIA_ASSETS,
  DEMO_INQUIRIES,
} from "./demo-data";
import type {
  CmsProject,
  CmsService,
  CmsJournalArticle,
  CmsSiteSettings,
  CmsMediaAsset,
  CmsInquiry,
} from "./types";

export interface LocalCmsStore {
  projects: CmsProject[];
  services: CmsService[];
  journal: CmsJournalArticle[];
  settings: CmsSiteSettings;
  media: CmsMediaAsset[];
  inquiries: CmsInquiry[];
}

const STORE_PATH = path.join(process.cwd(), "data", "cms-content.json");

function getDefaultStore(): LocalCmsStore {
  return {
    projects: DEMO_PROJECTS,
    services: DEMO_SERVICES,
    journal: DEMO_JOURNAL,
    settings: DEMO_SITE_SETTINGS,
    media: DEMO_MEDIA_ASSETS,
    inquiries: DEMO_INQUIRIES,
  };
}

export async function readLocalCmsStore(): Promise<LocalCmsStore> {
  try {
    const raw = await readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalCmsStore>;
    const defaults = getDefaultStore();
    return {
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      services: Array.isArray(parsed.services)
        ? parsed.services.map((s, idx) => ({
            ...s,
            images:
              Array.isArray(s.images) && s.images.length > 0
                ? s.images
                : defaults.services[idx]?.images ?? [],
          }))
        : defaults.services,
      journal: Array.isArray(parsed.journal) ? parsed.journal : defaults.journal,
      settings: parsed.settings
        ? {
            ...defaults.settings,
            ...parsed.settings,
            homepage: {
              ...defaults.settings.homepage!,
              ...(parsed.settings.homepage ?? {}),
            },
          }
        : defaults.settings,
      media: Array.isArray(parsed.media) ? parsed.media : defaults.media,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : defaults.inquiries,
    };
  } catch {
    const defaults = getDefaultStore();
    try {
      await writeLocalCmsStore(defaults);
    } catch {
      // Read-only serverless filesystem (e.g. Vercel runtime) falls back cleanly to defaults
    }
    return defaults;
  }
}

export async function writeLocalCmsStore(store: LocalCmsStore): Promise<boolean> {
  try {
    await mkdir(path.dirname(STORE_PATH), { recursive: true });
    await writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}
