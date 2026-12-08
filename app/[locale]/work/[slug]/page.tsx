import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyClient } from "@/components/work/CaseStudyClient";
import { PROJECTS } from "@/data/projects";
import { SITE_INFO } from "@/data/homepage";
import { LOCALES, isLocale } from "@/lib/i18n/config";
import {
  getLocalizedNextProject,
  getLocalizedProjectBySlug,
} from "@/lib/i18n/dictionaries";

interface LocaleCaseStudyPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECTS.map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: LocaleCaseStudyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const project = getLocalizedProjectBySlug(slug, locale);
  if (!project) {
    return { title: "Case Study Not Found" };
  }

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

  const project = getLocalizedProjectBySlug(slug, locale);
  if (!project) {
    notFound();
  }

  const nextProject = getLocalizedNextProject(project.slug, locale);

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
