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
    { index: "01", label: dict.nav.work, href: `/${locale}/work`, isContact: false },
    { index: "02", label: dict.nav.services, href: `/${locale}#services`, isContact: false },
    { index: "03", label: dict.nav.about, href: `/${locale}#about`, isContact: false },
    { index: "04", label: dict.nav.journal, href: `/${locale}#journal`, isContact: false },
    { index: "05", label: dict.nav.contact, href: `/${locale}#contact`, isContact: true },
  ];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          mobileOpen
            ? "border-b border-dark-border bg-dark-bg text-dark-ink"
            : scrolled
            ? "border-b border-border bg-bg/94 backdrop-blur-md"
            : "border-b border-transparent bg-bg/80 backdrop-blur-sm"
        }`}
      >
        <Container>
          <div className="flex h-[74px] items-center justify-between">
            {/* Logo / Wordmark */}
            <Link
              href={`/${locale}`}
              onClick={() => setMobileOpen(false)}
              className="group flex items-center gap-3 transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none"
              aria-label="PT Warna Timur Kreasindo Home"
            >
              <span
                className={`text-lg font-semibold tracking-[-0.04em] transition-colors ${
                  mobileOpen ? "text-dark-ink" : "text-ink"
                }`}
              >
                {SITE_INFO.shortName}
              </span>
              <span
                className={`hidden h-4 w-px sm:inline-block ${
                  mobileOpen ? "bg-dark-border" : "bg-border"
                }`}
              />
              <span
                className={`hidden font-mono text-[11px] uppercase tracking-[0.12em] transition-colors sm:inline-block ${
                  mobileOpen
                    ? "text-dark-muted"
                    : "text-ink-secondary group-hover:text-ink"
                }`}
              >
                Warna Timur Kreasindo
              </span>
            </Link>

            {/* Desktop Navigation + Locale Switcher */}
            <div className="hidden items-center gap-7 md:flex">
              <nav
                aria-label="Primary Navigation"
                className="flex items-center gap-7"
              >
                {navItems.map((item) => {
                  const isWorkActive =
                    item.href === `/${locale}/work` &&
                    pathname.startsWith(`/${locale}/work`);

                  if (item.isContact) {
                    return (
                      <Link
                        key={item.index}
                        href={item.href}
                        className="group inline-flex items-center gap-1.5 border border-ink px-4 py-2 text-[13px] font-medium tracking-[-0.01em] text-ink transition-all duration-200 hover:bg-ink hover:text-bg active:scale-[0.98]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    );
                  }

                  return (
                    <Link
                      key={item.index}
                      href={item.href}
                      className={`relative py-1 text-[14px] tracking-[-0.01em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-ink after:transition-all after:duration-300 ${
                        isWorkActive
                          ? "font-medium text-ink after:w-full"
                          : "font-normal text-ink-secondary hover:text-ink after:w-0 hover:after:w-full"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              {/* ID / EN Switcher */}
              <div
                aria-label="Language switcher"
                className="inline-flex items-center border border-border font-mono text-[11px] uppercase tracking-[0.08em]"
              >
                <Link
                  href={idHref}
                  hrefLang="id"
                  className={`px-2.5 py-1.5 transition-colors ${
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
                  className={`px-2.5 py-1.5 transition-colors ${
                    locale === "en"
                      ? "bg-ink text-bg"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  EN
                </Link>
              </div>
            </div>

            {/* Mobile Controls: Locale + Menu Trigger */}
            <div className="flex items-center gap-2 md:hidden">
              <Link
                href={locale === "id" ? enHref : idHref}
                onClick={() => setMobileOpen(false)}
                className={`border px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  mobileOpen
                    ? "border-dark-border text-dark-muted hover:text-dark-ink"
                    : "border-border text-ink-secondary hover:border-ink hover:text-ink"
                }`}
              >
                {locale === "id" ? "EN" : "ID"}
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-editorial-menu"
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-all duration-200 active:scale-[0.97] ${
                  mobileOpen
                    ? "border-dark-border text-dark-ink hover:border-dark-ink"
                    : "border-border text-ink hover:border-ink"
                }`}
              >
                <span>{mobileOpen ? dict.nav.close : dict.nav.menu}</span>
              </button>
            </div>
          </div>
        </Container>

        {/* Subtle Scroll Progress Hairline */}
        {!prefersReduced ? (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-ink/80"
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
            className="fixed inset-0 z-30 flex flex-col justify-between bg-dark-bg px-5 pb-10 pt-28 text-dark-ink md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {navItems.map((item, idx) => (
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
                    className="flex items-baseline justify-between border-b border-dark-border py-5 transition-colors active:text-dark-muted"
                  >
                    <span className="text-3xl font-medium tracking-[-0.03em] text-dark-ink">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-dark-muted">
                      {item.index}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4 border-t border-dark-border pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="inline-flex w-full items-center justify-between bg-dark-ink px-5 py-3.5 text-sm font-medium text-dark-bg transition-transform active:scale-[0.99]"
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
