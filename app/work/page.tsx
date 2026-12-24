import type { Metadata } from "next";
import { WorkIndexClient } from "@/components/work/WorkIndexClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore selected works and editorial case studies by PT Warna Timur Kreasindo (WTK) across Branding, Graphic Design, Photography, Videography, Illustration, and Digital Campaign.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <WorkIndexClient />;
}
