"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/homepage";
import {
  DEFAULT_LOCALE,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface SiteHeaderProps {
  locale?: Locale;
  onOpenInquiry: (service?: string) => void;
}

export function SiteHeader({
  locale = DEFAULT_LOCALE,
  onOpenInquiry,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const dict = getDictionary(locale);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { index: "01", label: dict.nav.home, href: `/${locale}` },
    { index: "02", label: dict.nav.studio, href: "/studio" },
    { index: "03", label: dict.nav.services, href: "/services" },
    { index: "04", label: dict.nav.works, href: `/${locale}/work` },
    { index: "05", label: dict.nav.journal, href: "/journal" },
  ];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const idHref = switchLocalePath(pathname, "id");
  const enHref = switchLocalePath(pathname, "en");

  const isActivePath = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === "/" || pathname === `/${locale}`;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          mobileOpen
            ? "border-b border-dark-border bg-dark-bg text-dark-ink"
            : scrolled
            ? "border-b border-border/80 bg-bg/92 backdrop-blur-md"
            : "border-b border-transparent bg-bg/75 backdrop-blur-sm"
        }`}
      >
        <Container>
          <div className="flex h-[76px] items-center justify-between gap-4">
            {/* Left — WTK Mark & Wordmark */}
            <Link
              href={`/${locale}`}
              onClick={() => setMobileOpen(false)}
              className="group flex items-center gap-2.5 focus-visible:outline-none"
              aria-label="PT Warna Timur Kreasindo Home"
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs transition-transform duration-300 group-hover:rotate-45 ${
                  mobileOpen
                    ? "bg-accent text-ink"
                    : "bg-ink text-accent"
                }`}
              >
                ✦
              </span>
              <span
                className={`font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.04em] transition-colors ${
                  mobileOpen ? "text-dark-ink" : "text-ink"
                }`}
              >
                {SITE_INFO.shortName}
              </span>
            </Link>

            {/* Center — Minimalist Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-7 lg:flex"
            >
              {navItems.map((item) => {
                const active = isActivePath(item.href);
                return (
                  <Link
                    key={item.index}
                    href={item.href}
                    className={`relative inline-flex items-center gap-1.5 py-1 text-[14px] tracking-[-0.01em] transition-colors duration-200 ${
                      active
                        ? "font-medium text-ink"
                        : "font-normal text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent ring-1 ring-ink/25"
                      />
                    ) : null}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right — Locale Switcher + Pill CTA */}
            <div className="hidden items-center gap-3 lg:flex">
              <div
                aria-label="Language switcher"
                className="inline-flex items-center rounded-full border border-border bg-surface-elevated p-0.5 font-mono text-[10px] uppercase tracking-[0.08em]"
              >
                <Link
                  href={idHref}
                  hrefLang="id"
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    locale === "id"
                      ? "bg-ink text-bg"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  ID
                </Link>
                <Link
                  href={enHref}
                  hrefLang="en"
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    locale === "en"
                      ? "bg-ink text-bg"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  EN
                </Link>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-bg transition-all duration-200 hover:bg-ink/90 active:scale-[0.98]"
              >
                <span>{dict.nav.contact}</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:rotate-12">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href={locale === "id" ? enHref : idHref}
                onClick={() => setMobileOpen(false)}
                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                  mobileOpen
                    ? "border-dark-border text-dark-muted hover:text-dark-ink"
                    : "border-border bg-surface-elevated text-ink-secondary hover:border-ink hover:text-ink"
                }`}
              >
                {locale === "id" ? "EN" : "ID"}
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-editorial-menu"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-all active:scale-[0.97] ${
                  mobileOpen
                    ? "border-dark-border bg-dark-surface text-dark-ink"
                    : "border-ink bg-ink text-bg"
                }`}
              >
                <span>{mobileOpen ? dict.nav.close : dict.nav.menu}</span>
              </button>
            </div>
          </div>
        </Container>

        {/* Subtle Scroll Progress Hairline */}
        {!prefersReduced && !mobileOpen ? (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ink/80"
          />
        ) : null}
      </header>

      {/* Full-Screen Editorial Mobile Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-editorial-menu"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-dark-bg px-5 pb-10 pt-28 text-dark-ink lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {[...navItems, { index: "06", label: "Contact", href: "/contact" }].map(
                (item, idx) => (
                  <motion.div
                    key={item.index}
                    initial={
                      prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: prefersReduced ? 0 : 0.04 * idx,
                      duration: 0.36,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline justify-between border-b border-dark-border py-4 transition-colors active:text-accent"
                    >
                      <span className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.03em] text-dark-ink">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-dark-muted">
                        {item.index}
                      </span>
                    </Link>
                  </motion.div>
                )
              )}
            </nav>

            <div className="space-y-4 border-t border-dark-border pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="inline-flex w-full items-center justify-between rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-ink transition-transform active:scale-[0.99]"
              >
                <span>{dict.nav.startProject}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <div className="flex flex-col gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-dark-muted">
                <span>{SITE_INFO.email}</span>
                <span>{SITE_INFO.location}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
