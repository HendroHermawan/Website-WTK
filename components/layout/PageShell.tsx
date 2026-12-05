"use client";

import { useState, type ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { InquiryModal } from "@/components/ui/InquiryModal";

interface PageShellProps {
  children: (props: {
    openInquiry: (service?: string) => void;
  }) => ReactNode;
}

export function PageShell({ children }: PageShellProps) {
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
        {children({ openInquiry })}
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
