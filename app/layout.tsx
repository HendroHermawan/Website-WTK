import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { WtkConciergeWidget } from "@/components/ui/WtkConciergeWidget";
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
    "PT Warna Timur Kreasindo (WTK) — Agensi kreatif strategis di Bogor & Jakarta untuk corporate branding, laporan keberlanjutan (ESG & Annual Report), produksi film korporasi, fotografi industri, buku & kalender korporasi, serta desain booth pameran & ruang.",
  keywords: [
    "PT Warna Timur Kreasindo",
    "WTK",
    "Strategic Creative Agency Indonesia",
    "Agensi Kreatif Jakarta Bogor",
    "Jasa Corporate Branding Indonesia",
    "Jasa Pembuatan Sustainability Report ESG",
    "Jasa Desain Annual Report Perusahaan",
    "Jasa Video Company Profile & Film Korporasi",
    "Jasa Fotografi Industri & Pertambangan",
    "Jasa Desain Booth Pameran & Exhibition",
    "Jasa Desain Kalender Perusahaan & Buku Kurikulum",
    "Jasa Environmental Graphics & Interior Kantor",
    "Indonesia Creative Agency for International Brands",
    "Exhibition Booth Design Jakarta Indonesia",
    "Mining & Energy Production House Indonesia",
    "ESG Sustainability Report Agency Southeast Asia",
    "Corporate Film Production Indonesia",
    "Brand Identity",
    "Spatial & Experiential Design",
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

const SITE_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://warnatimur.com/#organization",
      name: "PT Warna Timur Kreasindo",
      alternateName: ["WTK", "Warna Timur", "Warna Timur Kreasindo"],
      url: "https://warnatimur.com",
      logo: "https://warnatimur.com/favicon-192x192.png",
      image: "https://warnatimur.com/images/wtk/og-share-wtk.jpg",
      description:
        "Strategic creative agency in Indonesia partnering with corporations, BUMN, mining & energy leaders, banks, and institutions across Brand & Identity, Content & Film Production, Corporate & Sustainability Communication (ESG/Annual Reports), and Spatial & Experiential Design.",
      email: "hello@warnatimur.com",
      telephone: "+62-813-8433-3404",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bogor",
        addressRegion: "Jawa Barat",
        addressCountry: "ID",
      },
      areaServed: [
        { "@type": "Country", name: "Indonesia" },
        { "@type": "Country", name: "Singapore" },
        { "@type": "Country", name: "Australia" },
        { "@type": "Country", name: "Japan" },
        { "@type": "Place", name: "Southeast Asia & APAC" },
        { "@type": "Place", name: "Global" },
      ],
      knowsLanguage: ["en", "id"],
      founder: {
        "@type": "Person",
        name: "Hendro Hermawan",
        jobTitle: "Founder & Creative Director",
      },
      sameAs: ["https://www.instagram.com/warnatimur/"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Strategic Creative Agency Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Brand & Identity Systems",
              description:
                "Corporate brand strategy, logo & visual identity systems, brand guidelines, executive stationery, and operational fleet branding.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Content & Film Production",
              description:
                "Corporate & commercial films, industrial & mining field documentary photography, and commercial product advertising photography.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Corporate & Sustainability Communication (ESG & Publishing)",
              description:
                "Sustainability Reports (ESG), Annual Reports, corporate calendars, institutional key visuals, and multi-volume educational book publishing.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Spatial & Experiential Design",
              description:
                "Trade exhibition booths & pavilions, office interior environmental graphics, hospitality lounges, and architectural wayfinding signage.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://warnatimur.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Apa saja layanan utama PT Warna Timur Kreasindo (WTK)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "WTK beroperasi dalam empat pilar strategis: Merek & Identitas (Corporate Branding), Konten & Produksi (Film Korporasi & Fotografi Industri/Komersial), Komunikasi Korporasi & Keberlanjutan (Sustainability Report ESG, Annual Report, Buku & Kalender Korporasi), serta Desain Ruang & Pengalaman (Booth Pameran, Interior Kantor & Wayfinding).",
          },
        },
        {
          "@type": "Question",
          name: "Apakah WTK berpengalaman menangani korporasi, BUMN, perbankan, dan perusahaan pertambangan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ya. WTK telah dipercaya oleh lebih dari 36 perusahaan dan institusi terkemuka termasuk Bank Indonesia, BRI, BNI Asset Management, Vale Base Metals, PT Sumbawa Timur Mining, PT Sumbawa Timur Geothermal, PT Masmindo Dwi Area, PT HM Sampoerna Tbk., ELTI Gramedia, OMRON, PDAM Tirta Pakuan, dan Perumda Pasar Pakuan Jaya.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah WTK dapat menangani produksi lapangan di luar Jakarta dan Bogor?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ya. Meski berbasis di Bogor–Jakarta, tim produksi WTK rutin bertugas ke berbagai lokasi industri dan proyek di seluruh Indonesia termasuk Sumbawa, Sulawesi, Kalimantan, dan wilayah Indonesia Timur.",
          },
        },
      ],
    },
  ],
};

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
            <WtkConciergeWidget />
            <BackToTopButton />
          </MotionProvider>
        </ThemeProvider>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SITE_STRUCTURED_DATA),
          }}
        />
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
