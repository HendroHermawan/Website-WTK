import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "@/lib/i18n/config";
import { ShowreelPageClient } from "@/components/pages/ShowreelPageClient";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: "Showreel",
    description:
      locale === "id"
        ? "Kumpulan produksi corporate film, brand activation, dan motion showreel PT Warna Timur Kreasindo (WTK)."
        : "Watch corporate films, brand activation reels, and motion visual productions by PT Warna Timur Kreasindo (WTK).",
  };
}

export default async function LocalizedShowreelPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ShowreelPageClient />;
}
