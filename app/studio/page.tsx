import type { Metadata } from "next";
import { StudioPageClient } from "@/components/pages/StudioPageClient";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Discover PT Warna Timur Kreasindo (WTK) — a multidisciplinary creative innovation space uniting strategy, design, photography, film, and visual storytelling.",
};

export default function StudioPage() {
  return <StudioPageClient />;
}
