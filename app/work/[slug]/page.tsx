import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyClient } from "@/components/work/CaseStudyClient";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/projects";
import { SITE_INFO } from "@/data/homepage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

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
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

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
