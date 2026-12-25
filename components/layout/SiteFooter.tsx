"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";

interface SiteFooterProps {
  locale?: Locale;
}

export function SiteFooter({ locale = DEFAULT_LOCALE }: SiteFooterProps) {
  const isId = locale === "id";
  const [studioTime, setStudioTime] = useState("—:— WIB");

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setStudioTime(`${fmt} WIB`);
      } catch {
        setStudioTime("09:00 WIB");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="bg-[#0A0A09] pt-14 pb-10 text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div id="wtk-footer-wordmark">
          {/* Bottom Bar: Hybrid Page Links + Socials + Live WIB Clock */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href={`/${locale}/studio`}
                className="transition-colors hover:text-[#D9FF45]"
              >
                {isId ? "TENTANG" : "ABOUT"}
              </Link>
              <Link
                href={`/${locale}/services`}
                className="transition-colors hover:text-[#D9FF45]"
              >
                {isId ? "LAYANAN" : "SERVICES"}
              </Link>
              <Link
                href={`/${locale}/work`}
                className="transition-colors hover:text-[#D9FF45]"
              >
                {isId ? "KARYA" : "WORKS"}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="transition-colors hover:text-[#D9FF45]"
              >
                {isId ? "KONTAK" : "CONTACT"}
              </Link>
              <a
                href="https://www.instagram.com/warnatimur/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                INSTAGRAM
              </a>
              <a
                href="https://wa.me/6281384333404"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WHATSAPP
              </a>
            </div>
            <span>
              {isId ? "WAKTU LOKAL" : "LOCAL TIME"} / {studioTime}
            </span>
          </div>

          {/* Massive Edge-to-Edge Footer Wordmark (Echo Signature) */}
          <div className="mt-10 overflow-hidden">
            <p className="select-none text-center font-[family-name:var(--font-display)] text-[clamp(3rem,12.2vw,11rem)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white">
              WARNA{" "}
              <span
                style={{
                  color: "#D9FF45",
                  textShadow: "0 0 42px rgba(217, 255, 69, 0.55)",
                }}
              >
                /
              </span>{" "}
              TIMUR
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
