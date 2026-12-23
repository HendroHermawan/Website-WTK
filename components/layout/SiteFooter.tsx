"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/homepage";
import {
  useCmsHomepage,
  useCmsSettings,
} from "@/components/cms/CmsLiveProvider";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface SiteFooterProps {
  locale?: Locale;
}

export function SiteFooter({ locale = DEFAULT_LOCALE }: SiteFooterProps) {
  const dict = getDictionary(locale);
  const cmsSettings = useCmsSettings();
  const hp = useCmsHomepage();

  const navItems = [
    { label: dict.nav.studio, href: `/${locale}/studio` },
    { label: dict.nav.services, href: `/${locale}/services` },
    { label: dict.nav.works, href: `/${locale}/work` },
    { label: locale === "id" ? "Kontak" : "Contact", href: `/${locale}/contact` },
  ];

  const socials =
    cmsSettings.socials && cmsSettings.socials.length > 0
      ? cmsSettings.socials
      : SITE_INFO.socials;

  return (
    <footer className="bg-dark-bg text-dark-ink">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-24">
          {/* Column 1 — Official WTK Brand Identity */}
          <div className="lg:col-span-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3">
              <Image
                src="/images/wtk/logo/wtk-logo-white-letter.png"
                alt="PT Warna Timur Kreasindo (WTK)"
                width={280}
                height={80}
                className="h-16 w-auto object-contain sm:h-20"
              />
            </Link>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-dark-muted">
              {hp.footerDescription || dict.footer.description}
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div className="lg:col-span-2">
            <p className="text-meta text-dark-muted">{dict.footer.navHeading}</p>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-dark-ink/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact & Location */}
          <div className="lg:col-span-3">
            <p className="text-meta text-dark-muted">
              {dict.footer.contactHeading}
            </p>
            <div className="mt-5 space-y-3 text-sm text-dark-muted">
              <p className="text-dark-ink">{cmsSettings.email}</p>
              <p>{cmsSettings.phone}</p>
              <p className="max-w-[28ch] leading-relaxed">
                {cmsSettings.address}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-dark-muted/80">
                {cmsSettings.operatingHours}
              </p>
            </div>
          </div>

          {/* Column 4 — Social Channels */}
          <div className="lg:col-span-3">
            <p className="text-meta text-dark-muted">
              {dict.footer.socialHeading}
            </p>
            <ul className="mt-5 space-y-3">
              {socials.map((social) => {
                const rawHref = (social.href || "").trim();
                const normalizedHref =
                  rawHref.startsWith("@") &&
                  social.label.toLowerCase().includes("instagram")
                    ? `https://www.instagram.com/${rawHref.slice(1)}/`
                    : rawHref;
                const isExternal = normalizedHref.startsWith("http");
                return (
                  <li key={social.label}>
                    {isExternal ? (
                      <a
                        href={normalizedHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm text-dark-ink/80 transition-colors hover:text-accent"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-dark-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </a>
                    ) : (
                      <Link
                        href={`/${locale}/contact`}
                        className="group inline-flex items-center gap-1.5 text-sm text-dark-ink/80 transition-colors hover:text-accent"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-dark-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-dark-border py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-dark-muted">
            © 2026 {SITE_INFO.legalName}. {dict.footer.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
