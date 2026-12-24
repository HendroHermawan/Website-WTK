import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomepageClient } from "@/components/HomepageClient";
import { SITE_INFO } from "@/data/homepage";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: {
      absolute: dict.seo.homeTitle,
    },
    description: dict.seo.homeDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        id: "/id",
        en: "/en",
      },
    },
    openGraph: {
      title: dict.seo.homeTitle,
      description: dict.seo.homeDescription,
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
      images: [{ url: "/images/hero-studio.jpg" }],
    },
  };
}

export default async function LocalizedHomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_INFO.legalName,
    alternateName: SITE_INFO.shortName,
    url: "https://warnatimur.com",
    logo: "https://warnatimur.com/images/wtk/logo/wtk-logo-fc.png",
    sameAs: ["https://www.instagram.com/warnatimur/"],
    description: dict.seo.homeDescription,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HomepageClient locale={typedLocale} />
    </>
  );
}
