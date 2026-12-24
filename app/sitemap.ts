import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { LOCALES } from "@/lib/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://warnatimur.com"
  ).replace(/\/$/, "");

  const now = new Date();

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
  ];

  const homeRoutes: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages: {
        id: `${baseUrl}/id`,
        en: `${baseUrl}/en`,
      },
    },
  }));

  const workRoutes: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${baseUrl}/${locale}/work`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        id: `${baseUrl}/id/work`,
        en: `${baseUrl}/en/work`,
      },
    },
  }));

  const projectRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    PROJECTS.map((project) => ({
      url: `${baseUrl}/${locale}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          id: `${baseUrl}/id/work/${project.slug}`,
          en: `${baseUrl}/en/work/${project.slug}`,
        },
      },
    }))
  );

  const staticInternalRoutes: MetadataRoute.Sitemap = [
    "/work",
    "/studio",
    "/services",
    "/journal",
    "/showreel",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...rootRoute,
    ...homeRoutes,
    ...workRoutes,
    ...staticInternalRoutes,
    ...projectRoutes,
  ];
}
