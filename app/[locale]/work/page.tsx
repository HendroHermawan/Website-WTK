import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkIndexClient } from "@/components/work/WorkIndexClient";
import { LOCALES, isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface LocaleWorkPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleWorkPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.seo.workTitle,
    description: dict.seo.workDescription,
    alternates: {
      canonical: `/${locale}/work`,
      languages: {
        id: "/id/work",
        en: "/en/work",
      },
    },
    openGraph: {
      title: `${dict.seo.workTitle} — PT Warna Timur Kreasindo (WTK)`,
      description: dict.seo.workDescription,
      locale: locale === "id" ? "id_ID" : "en_US",
      images: [{ url: "/images/work-01-brand.jpg" }],
    },
  };
}

export default async function LocalizedWorkPage({
  params,
}: LocaleWorkPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <WorkIndexClient locale={locale} />;
}
