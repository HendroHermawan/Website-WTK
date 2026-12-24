import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyClient } from "@/components/work/CaseStudyClient";
import { PROJECTS, type CaseStudyProject } from "@/data/projects";
import { SITE_INFO } from "@/data/homepage";
import { readLocalCmsStore } from "@/lib/cms/local-store";
import { getPublicProjects } from "@/lib/cms/repository";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { CmsProject } from "@/lib/cms/types";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import {
  getLocalizedNextProject,
  getLocalizedProjectBySlug,
} from "@/lib/i18n/dictionaries";

function cmsToCaseStudy(p: CmsProject): CaseStudyProject {
  return {
    slug: p.slug,
    index: p.indexCode,
    title: p.title,
    client: p.clientName,
    sector: p.sector,
    category: p.category,
    year: p.year,
    summary: p.summary,
    overview: p.overview,
    backgroundAndChallenge: p.backgroundChallenge,
    creativeStrategy: p.creativeStrategy,
    visualExploration: p.visualExploration,
    finalOutcome: p.finalOutcome,
    deliverables: p.deliverables,
    coverImage: p.coverImageUrl,
    coverAlt: p.coverAlt,
    aspect: p.aspect,
    gallery: p.gallery,
    featured: p.featured,
    isDemo: p.isDemo,
  };
}

async function resolveProjectAndNext(
  slug: string,
  locale: Locale
): Promise<{ project: CaseStudyProject; nextProject: CaseStudyProject } | null> {
  const localized = getLocalizedProjectBySlug(slug, locale);
  if (localized) {
    return {
      project: localized,
      nextProject: getLocalizedNextProject(localized.slug, locale),
    };
  }
  const published = isSupabaseConfigured()
    ? await getPublicProjects()
    : (await readLocalCmsStore()).projects.filter((p) => p.status === "published");
  const idx = published.findIndex((p) => p.slug === slug);
  if (idx < 0) return null;
  const project = cmsToCaseStudy(published[idx]);
  const nextRaw = published[(idx + 1) % published.length];
  return {
    project,
    nextProject: cmsToCaseStudy(nextRaw),
  };
}

interface LocaleCaseStudyPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const cmsProjects = isSupabaseConfigured()
    ? await getPublicProjects()
    : (await readLocalCmsStore()).projects.filter((p) => p.status === "published");
  const slugs = new Set<string>([
    ...PROJECTS.map((p) => p.slug),
    ...cmsProjects.map((p) => p.slug),
  ]);
  return LOCALES.flatMap((locale) =>
    Array.from(slugs).map((slug) => ({
      locale,
      slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: LocaleCaseStudyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const resolved = await resolveProjectAndNext(slug, locale);
  if (!resolved) {
    return { title: "Case Study Not Found" };
  }
  const { project } = resolved;

  return {
    title: `${project.title} (${project.category})`,
    description: project.summary,
    alternates: {
      canonical: `/${locale}/work/${project.slug}`,
      languages: {
        id: `/id/work/${project.slug}`,
        en: `/en/work/${project.slug}`,
      },
    },
    openGraph: {
      title: `${project.title} — ${SITE_INFO.legalName}`,
      description: project.summary,
      locale: locale === "id" ? "id_ID" : "en_US",
      images: [{ url: project.coverImage, alt: project.coverAlt }],
    },
  };
}

export default async function LocalizedCaseStudyPage({
  params,
}: LocaleCaseStudyPageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const resolved = await resolveProjectAndNext(slug, locale);
  if (!resolved) {
    notFound();
  }
  const { project, nextProject } = resolved;

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    inLanguage: locale,
    name: project.title,
    description: project.summary,
    dateCreated: project.year,
    genre: project.category,
    creator: {
      "@type": "Organization",
      name: SITE_INFO.legalName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(creativeWorkJsonLd),
        }}
      />
      <CaseStudyClient
        locale={locale}
        project={project}
        nextProject={nextProject}
      />
    </>
  );
}
