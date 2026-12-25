import type { Metadata } from "next";
import { EchoStudioPreviewClient } from "@/components/preview/EchoStudioPreviewClient";
import { readLocalCmsStore } from "@/lib/cms/local-store";
import { SITE_INFO } from "@/data/homepage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      id: "/id",
    },
  },
};

export default async function HomePage() {
  const store = await readLocalCmsStore();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_INFO.legalName,
    alternateName: SITE_INFO.shortName,
    url: "https://warnatimur.com",
    logo: "https://warnatimur.com/images/wtk/logo/wtk-logo-fc.png",
    sameAs: ["https://www.instagram.com/warnatimur/"],
    description:
      "We partner with brands, corporations, and organizations to transform strategic vision into compelling stories, identities, and tangible experiences.",
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PT Warna Timur Kreasindo",
    alternateName: ["Warna Timur Kreasindo", "WTK"],
    url: "https://warnatimur.com",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <EchoStudioPreviewClient store={store} initialLocale="id" />
    </>
  );
}
