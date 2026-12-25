import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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
    "Strategic Creative Agency",
    "Creative Agency Indonesia",
    "Brand Identity",
    "Content & Production",
    "Sustainability Report",
    "Spatial & Experiential Design",
    "Photography",
    "Videography",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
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
        alt: "PT Warna Timur Kreasindo (WTK) — Strategic Creative Agency",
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

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-87GY501Y6H";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      id="top"
      className={`dark ${manrope.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-accent selection:text-[#111110]">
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
        <Analytics />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics-ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </body>
    </html>
  );
}
