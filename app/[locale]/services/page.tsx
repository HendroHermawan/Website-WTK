import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";
import { LOCALES, isLocale } from "@/lib/i18n/config";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore WTK's six core creative disciplines: Brand Identity, Graphic Design, Photography, Videography, Illustration, and Digital Marketing.",
};

export default async function LocalizedServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ServicesPageClient />;
}
