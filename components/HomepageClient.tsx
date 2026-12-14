"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutStudioSection } from "@/components/sections/AboutStudioSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { FeaturedShowreelSection } from "@/components/sections/FeaturedShowreelSection";
import { CreativeApproachSection } from "@/components/sections/CreativeApproachSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { InquiryModal } from "@/components/ui/InquiryModal";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";

interface HomepageClientProps {
  locale?: Locale;
}

export function HomepageClient({
  locale = DEFAULT_LOCALE,
}: HomepageClientProps) {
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
      <SiteHeader locale={locale} onOpenInquiry={openInquiry} />

      <main id="main-content" className="flex-1">
        {/* B — Hero */}
        <HeroSection locale={locale} onOpenInquiry={() => openInquiry()} />
        {/* C — Studio Introduction */}
        <AboutStudioSection
          locale={locale}
          onOpenInquiry={() => openInquiry()}
        />
        {/* D — Creative Disciplines */}
        <ServicesSection
          locale={locale}
          onSelectService={(service) => openInquiry(service)}
        />
        {/* E — Selected Works */}
        <SelectedWorksSection locale={locale} />
        {/* E2 — Featured Showreel & Film Production */}
        <FeaturedShowreelSection locale={locale} />
        {/* F — Creative Process */}
        <CreativeApproachSection locale={locale} />
        {/* H — Project Inquiry CTA */}
        <ContactCtaSection
          locale={locale}
          onOpenInquiry={() => openInquiry()}
        />
      </main>

      {/* I — Minimalist Dark Footer */}
      <SiteFooter locale={locale} />

      <InquiryModal
        key={inquirySession}
        open={inquiryOpen}
        initialService={preselectedService}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
}
