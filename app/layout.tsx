import type { Metadata } from "next";
import { Manrope, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
    "We transform ideas into meaningful visual experiences through strategy, design, photography, film and creative innovation.",
  keywords: [
    "PT Warna Timur Kreasindo",
    "WTK",
    "Creative Innovation Space",
    "Creative Studio",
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
      "We transform ideas into meaningful visual experiences through strategy, design, photography, film and creative innovation.",
    type: "website",
    locale: "en_US",
    siteName: "PT Warna Timur Kreasindo (WTK)",
    images: [
      {
        url: "/images/hero-editorial-wtk.jpg",
        width: 1200,
        height: 1500,
        alt: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
    description:
      "We transform ideas into meaningful visual experiences through strategy, design, photography, film and creative innovation.",
    images: ["/images/hero-editorial-wtk.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      id="top"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-accent selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.08em] focus:text-ink"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionProvider>
            {children}
            <BackToTopButton />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
