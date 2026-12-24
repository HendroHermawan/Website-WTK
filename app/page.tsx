import type { Metadata } from "next";
import { HomepageClient } from "@/components/HomepageClient";
import { SITE_INFO } from "@/data/homepage";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      id: "/id",
    },
  },
};

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_INFO.legalName,
    alternateName: SITE_INFO.shortName,
    url: "https://warnatimur.com",
    logo: "https://warnatimur.com/images/wtk/logo/wtk-logo-fc.png",
    sameAs: ["https://www.instagram.com/warnatimur/"],
    description:
      "We transform ideas into compelling visual experiences, brands and communication.",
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
      <HomepageClient />
    </>
  );
}
