import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { LOCALES, isLocale } from "@/lib/i18n/config";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a good idea? Start a project with PT Warna Timur Kreasindo (WTK).",
};

export default async function LocalizedContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ContactPageClient />;
}
