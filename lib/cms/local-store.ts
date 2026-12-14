import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { put, list } from "@vercel/blob";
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
const BLOB_CMS_PATHNAME = "wtk-cms/cms-content.json";

function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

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

function normalizeStore(parsed: Partial<LocalCmsStore>): LocalCmsStore {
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
}

async function readDiskCmsStore(): Promise<LocalCmsStore | null> {
  try {
    const raw = await readFile(STORE_PATH, "utf-8");
    return normalizeStore(JSON.parse(raw) as Partial<LocalCmsStore>);
  } catch {
    return null;
  }
}

export async function readLocalCmsStore(): Promise<LocalCmsStore> {
  // 1. Live cloud persistence via Vercel Blob (instant auto-update on Vercel!)
  if (isBlobConfigured()) {
    try {
      const { blobs } = await list({ prefix: BLOB_CMS_PATHNAME, limit: 1 });
      const cmsBlob = blobs.find((b) => b.pathname === BLOB_CMS_PATHNAME) ?? blobs[0];
      if (cmsBlob?.url) {
        const res = await fetch(`${cmsBlob.url}?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const parsed = (await res.json()) as Partial<LocalCmsStore>;
          return normalizeStore(parsed);
        }
      }
      // First-time seed: copy bundled data/cms-content.json into Vercel Blob
      const seed = (await readDiskCmsStore()) ?? getDefaultStore();
      try {
        await put(BLOB_CMS_PATHNAME, JSON.stringify(seed, null, 2), {
          access: "public",
          addRandomSuffix: false,
          allowOverwrite: true,
          contentType: "application/json",
          cacheControlMaxAge: 0,
        });
      } catch {
        // Ignore seed write errors and return seed cleanly
      }
      return seed;
    } catch {
      // Fall through to disk store on transient network issue
    }
  }

  // 2. Local filesystem fallback (dev/offline)
  const disk = await readDiskCmsStore();
  if (disk) return disk;

  const defaults = getDefaultStore();
  try {
    await writeLocalCmsStore(defaults);
  } catch {
    // Read-only serverless filesystem falls back cleanly to defaults
  }
  return defaults;
}

export async function writeLocalCmsStore(store: LocalCmsStore): Promise<boolean> {
  let saved = false;
  const serialized = JSON.stringify(store, null, 2);

  if (isBlobConfigured()) {
    try {
      await put(BLOB_CMS_PATHNAME, serialized, {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
        cacheControlMaxAge: 0,
      });
      saved = true;
    } catch {
      // Continue and attempt disk fallback
    }
  }

  try {
    await mkdir(path.dirname(STORE_PATH), { recursive: true });
    await writeFile(STORE_PATH, serialized, "utf-8");
    saved = true;
  } catch {
    // Expected on Vercel read-only runtime FS — Blob save above handles persistence
  }

  return saved;
}
