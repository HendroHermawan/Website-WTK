"use client";

import { PageShell } from "@/components/layout/PageShell";
import { FeaturedJournalSection } from "@/components/sections/FeaturedJournalSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export function JournalPageClient() {
  return (
    <PageShell>
      {({ openInquiry }) => (
        <div className="pt-16">
          <FeaturedJournalSection />
          <ContactCtaSection onOpenInquiry={() => openInquiry()} />
        </div>
      )}
    </PageShell>
  );
}
