import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a good idea? Start a project with PT Warna Timur Kreasindo (WTK).",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
