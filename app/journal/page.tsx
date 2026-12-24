import type { Metadata } from "next";
import { JournalPageClient } from "@/components/pages/JournalPageClient";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Thoughts, ideas, and visual culture essays from PT Warna Timur Kreasindo (WTK).",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return <JournalPageClient />;
}
