"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useTheme } from "@/components/ui/ThemeProvider";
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
  const { theme, toggleTheme } = useTheme();
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroPage =
    pathname === "/" ||
    pathname === "/id" ||
    pathname === "/en" ||
    pathname === "/showreel" ||
    pathname === "/id/showreel" ||
    pathname === "/en/showreel";

  const navItems = [
    { index: "01", label: dict.nav.studio, href: `/${locale}/studio` },
    { index: "02", label: dict.nav.services, href: `/${locale}/services` },
    { index: "03", label: dict.nav.works, href: `/${locale}/work` },
  ];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const threshold = isDarkHeroPage
        ? Math.max(window.innerHeight * 0.78, 420)
        : 24;
      setPastHero(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDarkHeroPage]);

  const overDark = isDarkHeroPage && !pastHero && !mobileOpen;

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
        className={`inset-x-0 top-0 z-40 transition-colors duration-300 ${
          mobileOpen
            ? "fixed border-b border-dark-border bg-dark-bg text-dark-ink"
            : "absolute border-b border-transparent bg-transparent"
        }`}
      >
        <Container>
          <div className="flex h-[88px] items-center justify-between gap-4 sm:h-[96px]">
            {/* Left — Official WTK Logo (Balanced Editorial Scale) */}
            <Link
              href={`/${locale}`}
              onClick={() => setMobileOpen(false)}
              className="group flex items-center gap-2.5 focus-visible:outline-none"
              aria-label="PT Warna Timur Kreasindo Home"
            >
              <Image
                src={
                  mobileOpen || overDark || theme === "dark"
                    ? "/images/wtk/logo/wtk-logo-white-letter.png"
                    : "/images/wtk/logo/wtk-logo-fc.png"
                }
                alt="PT Warna Timur Kreasindo (WTK)"
                width={220}
                height={64}
                priority
                className="h-12 w-auto object-contain transition-opacity duration-200 group-hover:opacity-85 sm:h-14"
              />
            </Link>

            {/* Center — Minimalist Adaptive Navigation (No Header Bar) */}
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
                      overDark
                        ? active
                          ? "font-medium text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]"
                          : "font-normal text-white/80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] hover:text-white"
                        : active
                        ? "font-medium text-ink"
                        : "font-normal text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {active ? (
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full bg-accent ${
                          overDark ? "" : "ring-1 ring-ink/25"
                        }`}
                      />
                    ) : null}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right — Theme Toggle + Adaptive Locale Switcher + Pill CTA */}
            <div className="hidden items-center gap-2.5 lg:flex">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Ganti ke mode terang"
                    : "Ganti ke mode gelap"
                }
                title={theme === "dark" ? "Light Mode" : "Dark Mode"}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  overDark
                    ? "border-white/25 bg-black/25 text-white backdrop-blur-md hover:border-accent hover:text-accent"
                    : "border-border bg-surface-elevated/90 text-ink backdrop-blur-sm hover:border-ink"
                }`}
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-accent" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              <div
                aria-label="Language switcher"
                className={`inline-flex items-center rounded-full border p-0.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                  overDark
                    ? "border-white/25 bg-black/25 backdrop-blur-md"
                    : "border-border bg-surface-elevated/90 backdrop-blur-sm"
                }`}
              >
                <Link
                  href={idHref}
                  hrefLang="id"
                  scroll={false}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    locale === "id"
                      ? overDark
                        ? "bg-white text-[#171717]"
                        : "bg-ink text-bg"
                      : overDark
                      ? "text-white/75 hover:text-white"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  ID
                </Link>
                <Link
                  href={enHref}
                  hrefLang="en"
                  scroll={false}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    locale === "en"
                      ? overDark
                        ? "bg-white text-[#171717]"
                        : "bg-ink text-bg"
                      : overDark
                      ? "text-white/75 hover:text-white"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  EN
                </Link>
              </div>

              <Link
                href={`/${locale}/contact`}
                className={`group inline-flex items-center gap-2.5 rounded-full py-1.5 pl-4 pr-1.5 text-[13px] font-medium transition-all duration-200 active:scale-[0.98] ${
                  overDark
                    ? "bg-white text-[#171717] hover:bg-accent hover:text-[#171717]"
                    : "bg-ink text-bg hover:bg-accent hover:text-[#171717]"
                }`}
              >
                <span>{dict.nav.contact}</span>
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 group-hover:rotate-12 ${
                    overDark
                      ? "bg-[#171717] text-white"
                      : "bg-accent text-[#171717]"
                  }`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Ganti ke mode terang"
                    : "Ganti ke mode gelap"
                }
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                  mobileOpen
                    ? "border-dark-border text-dark-ink"
                    : overDark
                    ? "border-white/30 bg-black/25 text-white backdrop-blur-md"
                    : "border-border bg-surface-elevated/90 text-ink"
                }`}
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5 text-accent" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
              <Link
                href={locale === "id" ? enHref : idHref}
                scroll={false}
                onClick={() => setMobileOpen(false)}
                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                  mobileOpen
                    ? "border-dark-border text-dark-muted hover:text-dark-ink"
                    : overDark
                    ? "border-white/30 bg-black/25 text-white backdrop-blur-md"
                    : "border-border bg-surface-elevated/90 text-ink-secondary hover:border-ink hover:text-ink"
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
                    : overDark
                    ? "border-white/30 bg-white text-[#171717]"
                    : "border-ink bg-ink text-bg"
                }`}
              >
                <span>{mobileOpen ? dict.nav.close : dict.nav.menu}</span>
              </button>
            </div>
          </div>
        </Container>

        {/* Subtle Scroll Progress Hairline pinned to top edge */}
        {!prefersReduced && !mobileOpen ? (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent"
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
