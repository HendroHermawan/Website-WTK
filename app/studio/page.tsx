import type { Metadata } from "next";
import { StudioPageClient } from "@/components/pages/StudioPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover PT Warna Timur Kreasindo (WTK) — a Strategic Creative Agency uniting brand strategy, commercial production, corporate communication, and spatial design.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return <StudioPageClient />;
}
