"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NAV_ITEMS, SITE_INFO } from "@/data/homepage";

export function SiteFooter() {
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
    <footer className="border-t border-border bg-bg text-ink">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-24">
          {/* Column 1 — Studio Identity */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="text-xl font-semibold tracking-[-0.04em]">
                {SITE_INFO.shortName}
              </span>
              <span className="h-4 w-px bg-border" />
              <span className="text-meta text-ink-muted">
                {SITE_INFO.tagline}
              </span>
            </Link>
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-ink-secondary">
              {SITE_INFO.legalName} — Transforming ideas into compelling visual
              experiences, brands, and communication for corporate and ambitious
              businesses.
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div className="lg:col-span-2">
            <p className="text-meta text-ink-muted">Navigation</p>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact & Location */}
          <div className="lg:col-span-3">
            <p className="text-meta text-ink-muted">Contact &amp; Location</p>
            <div className="mt-5 space-y-3 text-sm text-ink-secondary">
              <p className="text-ink">{SITE_INFO.email}</p>
              <p>{SITE_INFO.phone}</p>
              <p className="max-w-[28ch] leading-relaxed">
                {SITE_INFO.location}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                {SITE_INFO.operatingHours}
              </p>
            </div>
          </div>

          {/* Column 4 — Social Channels */}
          <div className="lg:col-span-3">
            <p className="text-meta text-ink-muted">Social Channels</p>
            <ul className="mt-5 space-y-3">
              {SITE_INFO.socials.map((social) => (
                <li key={social.label}>
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
            © 2026 {SITE_INFO.legalName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
