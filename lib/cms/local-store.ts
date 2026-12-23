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
const MEMORY_CACHE_TTL_MS =
  process.env.NODE_ENV === "production" ? 5 * 60 * 1000 : 0;

let memoryCache: { data: LocalCmsStore; expiresAt: number } | null = null;
let cachedBlobUrl: string | null = null;
let blobPausedUntil = 0;

function isBlobConfigured(): boolean {
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return false;
  }
  if (Date.now() < blobPausedUntil) {
    return false;
  }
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
  if (memoryCache && Date.now() < memoryCache.expiresAt) {
    return memoryCache.data;
  }

  // 1. Live cloud persistence via Vercel Blob (cached to minimize Advanced Operations)
  if (isBlobConfigured()) {
    try {
      if (!cachedBlobUrl) {
        const { blobs } = await list({ prefix: BLOB_CMS_PATHNAME, limit: 1 });
        const cmsBlob =
          blobs.find((b) => b.pathname === BLOB_CMS_PATHNAME) ?? blobs[0];
        if (cmsBlob?.url) {
          cachedBlobUrl = cmsBlob.url;
        }
      }

      if (cachedBlobUrl) {
        const res = await fetch(cachedBlobUrl, { next: { revalidate: 60 } });
        if (res.ok) {
          const parsed = (await res.json()) as Partial<LocalCmsStore>;
          const normalized = normalizeStore(parsed);
          memoryCache = {
            data: normalized,
            expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
          };
          return normalized;
        }
      }
    } catch {
      // Pause Blob attempts for 10 minutes on quota/network error and fall back cleanly to disk
      blobPausedUntil = Date.now() + 10 * 60 * 1000;
    }
  }

  // 2. Bundled data/cms-content.json fallback (always fast, zero Blob quota usage)
  const disk = await readDiskCmsStore();
  if (disk) {
    memoryCache = {
      data: disk,
      expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
    };
    return disk;
  }

  return getDefaultStore();
}

export async function writeLocalCmsStore(store: LocalCmsStore): Promise<boolean> {
  let saved = false;
  const serialized = JSON.stringify(store, null, 2);
  memoryCache = {
    data: store,
    expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
  };

  if (isBlobConfigured()) {
    try {
      const uploaded = await put(BLOB_CMS_PATHNAME, serialized, {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
        cacheControlMaxAge: 0,
      });
      cachedBlobUrl = uploaded.url;
      saved = true;
    } catch {
      blobPausedUntil = Date.now() + 10 * 60 * 1000;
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
