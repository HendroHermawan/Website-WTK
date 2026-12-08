import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
    template: "%s — PT Warna Timur Kreasindo (WTK)",
  },
  description:
    "PT Warna Timur Kreasindo (WTK) is a creative innovation space transforming ideas into compelling visual experiences, brands, and communication.",
  keywords: [
    "PT Warna Timur Kreasindo",
    "WTK",
    "Creative Design Studio",
    "Brand Identity",
    "Graphic Design",
    "Photography",
    "Videography",
    "Illustration",
    "Digital Marketing",
  ],
  openGraph: {
    title: "PT Warna Timur Kreasindo (WTK) — Creative Ideas. Meaningful Impact.",
    description:
      "We transform ideas into compelling visual experiences, brands and communication.",
    type: "website",
    locale: "en_US",
    siteName: "PT Warna Timur Kreasindo (WTK)",
    images: [
      {
        url: "/images/hero-studio.jpg",
        width: 1600,
        height: 900,
        alt: "PT Warna Timur Kreasindo (WTK) — Creative Design Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
    description:
      "We transform ideas into compelling visual experiences, brands and communication.",
    images: ["/images/hero-studio.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      id="top"
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-ink selection:text-bg">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:border focus:border-ink focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.08em] focus:text-bg"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
