import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";
import { DEMO_SERVICES } from "@/lib/cms/demo-data";
import { getServiceSlug } from "@/lib/cms/services-pillars";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_SERVICES.map((service) => ({
    slug: getServiceSlug(service.title),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = DEMO_SERVICES.find((s) => getServiceSlug(s.title) === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} — Services`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = DEMO_SERVICES.find((s) => getServiceSlug(s.title) === slug);
  if (!service) notFound();

  return <ServiceDetailClient initialService={service} />;
}
