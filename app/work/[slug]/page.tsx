import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyClient } from "@/components/work/CaseStudyClient";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
  type CaseStudyProject,
} from "@/data/projects";
import { SITE_INFO } from "@/data/homepage";
import { readLocalCmsStore } from "@/lib/cms/local-store";
import { getPublicProjects } from "@/lib/cms/repository";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { CmsProject } from "@/lib/cms/types";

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
  slug: string
): Promise<{ project: CaseStudyProject; nextProject: CaseStudyProject } | null> {
  const staticProj = getProjectBySlug(slug);
  if (staticProj) {
    return {
      project: staticProj,
      nextProject: getNextProject(staticProj.slug),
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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const cmsProjects = isSupabaseConfigured()
    ? await getPublicProjects()
    : (await readLocalCmsStore()).projects.filter((p) => p.status === "published");
  const slugs = new Set<string>([
    ...PROJECTS.map((p) => p.slug),
    ...cmsProjects.map((p) => p.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await resolveProjectAndNext(slug);

  if (!resolved) {
    return {
      title: "Case Study Not Found",
    };
  }
  const { project } = resolved;

  return {
    title: `${project.title} (${project.category})`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${SITE_INFO.legalName}`,
      description: project.summary,
      images: [{ url: project.coverImage, alt: project.coverAlt }],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const resolved = await resolveProjectAndNext(slug);

  if (!resolved) {
    notFound();
  }
  const { project, nextProject } = resolved;

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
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
      <CaseStudyClient project={project} nextProject={nextProject} />
    </>
  );
}
