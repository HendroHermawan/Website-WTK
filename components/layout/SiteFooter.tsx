"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/homepage";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface SiteFooterProps {
  locale?: Locale;
}

export function SiteFooter({ locale = DEFAULT_LOCALE }: SiteFooterProps) {
  const dict = getDictionary(locale);

  const navItems = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.studio, href: "/studio" },
    { label: dict.nav.services, href: "/services" },
    { label: dict.nav.works, href: `/${locale}/work` },
    { label: dict.nav.journal, href: "/journal" },
    { label: "Contact", href: "/contact" },
  ];

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="bg-dark-bg text-dark-ink">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-24">
          {/* Column 1 — WTK Brand Identity */}
          <div className="lg:col-span-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm text-ink"
              >
                ✦
              </span>
              <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.04em] text-dark-ink">
                {SITE_INFO.shortName}
              </span>
              <span className="h-4 w-px bg-dark-border" />
              <span className="text-meta text-dark-muted">
                {dict.brandTagline}
              </span>
            </Link>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-dark-muted">
              {dict.footer.description}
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
              <p className="text-dark-ink">{SITE_INFO.email}</p>
              <p>{SITE_INFO.phone}</p>
              <p className="max-w-[28ch] leading-relaxed">
                {SITE_INFO.location}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-dark-muted/80">
                {SITE_INFO.operatingHours}
              </p>
            </div>
          </div>

          {/* Column 4 — Social Channels */}
          <div className="lg:col-span-3">
            <p className="text-meta text-dark-muted">
              {dict.footer.socialHeading}
            </p>
            <ul className="mt-5 space-y-3">
              {SITE_INFO.socials.map((social) => (
                <li key={social.label}>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 text-sm text-dark-ink/80 transition-colors hover:text-accent"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-dark-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-dark-border py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-dark-muted">
            © 2026 {SITE_INFO.legalName}. {dict.footer.rights}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-dark-border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-dark-ink transition-colors hover:border-accent hover:text-accent"
          >
            <span>{dict.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
