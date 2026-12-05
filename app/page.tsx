import { HomepageClient } from "@/components/HomepageClient";
import { SITE_INFO } from "@/data/homepage";

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_INFO.legalName,
    alternateName: SITE_INFO.shortName,
    description:
      "We transform ideas into compelling visual experiences, brands and communication.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HomepageClient />
    </>
  );
}
