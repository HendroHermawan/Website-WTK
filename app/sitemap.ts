import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { LOCALES } from "@/lib/i18n/config";
import { getPublicProjects } from "@/lib/cms/repository";
import { readLocalCmsStore } from "@/lib/cms/local-store";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://warnatimur.com"
  ).replace(/\/$/, "");

  const now = new Date();

  let liveSlugs: string[] = [];
  try {
    const published = isSupabaseConfigured()
      ? await getPublicProjects()
      : (await readLocalCmsStore()).projects.filter(
          (p) => p.status === "published"
        );
    liveSlugs = published.map((p) => p.slug);
  } catch {
    liveSlugs = [];
  }

  const allSlugs = Array.from(
    new Set([...PROJECTS.map((p) => p.slug), ...liveSlugs])
  );

  const rootRoute: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          id: `${baseUrl}/id`,
          en: `${baseUrl}/en`,
        },
      },
    },
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const localizedPages = ["", "/studio", "/services", "/work", "/contact"];
  const localizedRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    localizedPages.map((subpath) => ({
      url: `${baseUrl}/${locale}${subpath}`,
      lastModified: now,
      changeFrequency: subpath === "" || subpath === "/work" ? "weekly" : "monthly",
      priority: subpath === "" ? 1 : subpath === "/work" || subpath === "/services" ? 0.9 : 0.85,
      alternates: {
        languages: {
          id: `${baseUrl}/id${subpath}`,
          en: `${baseUrl}/en${subpath}`,
        },
      },
    }))
  );

  const projectRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    allSlugs.map((slug) => ({
      url: `${baseUrl}/${locale}/work/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.82,
      alternates: {
        languages: {
          id: `${baseUrl}/id/work/${slug}`,
          en: `${baseUrl}/en/work/${slug}`,
        },
      },
    }))
  );

  return [...rootRoute, ...localizedRoutes, ...projectRoutes];
}
