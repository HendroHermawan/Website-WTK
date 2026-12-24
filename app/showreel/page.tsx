import type { Metadata } from "next";
import { ShowreelPageClient } from "@/components/pages/ShowreelPageClient";

export const metadata: Metadata = {
  title: "Showreel",
  description:
    "Watch corporate films, brand activation reels, and motion visual productions by PT Warna Timur Kreasindo (WTK).",
  alternates: { canonical: "/showreel" },
};

export default function ShowreelPage() {
  return <ShowreelPageClient />;
}
