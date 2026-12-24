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
    process.env.NEXT_PUBLIC_SITE_URL || "https://warnatimur.com"
  ),
  title: {
    default: "PT Warna Timur Kreasindo (WTK) — Strategic Creative Agency",
    template: "%s — PT Warna Timur Kreasindo (WTK)",
  },
  description:
    "We partner with brands, corporations, and organizations to transform strategic vision into compelling stories, identities, and tangible experiences.",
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
    title: "PT Warna Timur Kreasindo (WTK) — Turning Creative Ideas Into Meaningful Impact",
    description:
      "We partner with brands, corporations, and organizations to transform strategic vision into compelling stories, identities, and tangible experiences.",
    type: "website",
    url: "https://warnatimur.com",
    locale: "en_US",
    siteName: "PT Warna Timur Kreasindo (WTK)",
    images: [
      {
        url: "/images/wtk/og-share-wtk.jpg",
        width: 1200,
        height: 630,
        alt: "PT Warna Timur Kreasindo (WTK) — Creative Innovation Space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Warna Timur Kreasindo (WTK) — Strategic Creative Agency",
    description:
      "We partner with brands, corporations, and organizations to transform strategic vision into compelling stories, identities, and tangible experiences.",
    images: ["/images/wtk/og-share-wtk.jpg"],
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
