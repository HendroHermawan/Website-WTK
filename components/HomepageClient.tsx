"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { AboutStudioSection } from "@/components/sections/AboutStudioSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { FeaturedJournalSection } from "@/components/sections/FeaturedJournalSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { InquiryModal } from "@/components/ui/InquiryModal";

export function HomepageClient() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySession, setInquirySession] = useState(0);
  const [preselectedService, setPreselectedService] = useState<
    string | undefined
  >(undefined);

  const openInquiry = (service?: string) => {
    setPreselectedService(service);
    setInquirySession((prev) => prev + 1);
    setInquiryOpen(true);
  };

  return (
    <>
      <SiteHeader onOpenInquiry={openInquiry} />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenInquiry={() => openInquiry()} />
        <SelectedWorksSection />
        <AboutStudioSection onOpenInquiry={() => openInquiry()} />
        <ServicesSection onSelectService={(service) => openInquiry(service)} />
        <CreativeApproachSection />
        <FeaturedJournalSection />
        <ContactCtaSection onOpenInquiry={() => openInquiry()} />
      </main>

      <SiteFooter />

      <InquiryModal
        key={inquirySession}
        open={inquiryOpen}
        initialService={preselectedService}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
}
