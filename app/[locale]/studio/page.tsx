import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioPageClient } from "@/components/pages/StudioPageClient";
import { LOCALES, isLocale } from "@/lib/i18n/config";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover PT Warna Timur Kreasindo (WTK) — a Strategic Creative Agency partnering with brands, corporations, and institutions.",
};

export default async function LocalizedStudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <StudioPageClient />;
}
