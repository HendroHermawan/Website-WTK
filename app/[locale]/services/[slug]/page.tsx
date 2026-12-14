import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";
import { DEMO_SERVICES } from "@/lib/cms/demo-data";
import { getServiceSlug } from "@/lib/cms/services-pillars";
import { isLocale, LOCALES } from "@/lib/i18n/config";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    DEMO_SERVICES.map((service) => ({
      locale,
      slug: getServiceSlug(service.title),
    }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const service = DEMO_SERVICES.find((s) => getServiceSlug(s.title) === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} — Services`,
    description: service.summary,
  };
}

export default async function LocalizedServiceDetailPage({
  params,
}: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const service = DEMO_SERVICES.find((s) => getServiceSlug(s.title) === slug);
  if (!service) notFound();

  return <ServiceDetailClient initialService={service} locale={locale} />;
}
