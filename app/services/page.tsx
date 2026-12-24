import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore WTK's six core creative disciplines: Brand Identity, Graphic Design, Photography, Videography, Illustration, and Digital Marketing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
