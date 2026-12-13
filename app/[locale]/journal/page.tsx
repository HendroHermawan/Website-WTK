import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalPageClient } from "@/components/pages/JournalPageClient";
import { LOCALES, isLocale } from "@/lib/i18n/config";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Thoughts, ideas, and visual culture essays from PT Warna Timur Kreasindo (WTK).",
};

export default async function LocalizedJournalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <JournalPageClient />;
}
