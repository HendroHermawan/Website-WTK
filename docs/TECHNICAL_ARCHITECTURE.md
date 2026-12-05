# TECHNICAL_ARCHITECTURE.md — PT Warna Timur Kreasindo (WTK)

> **Stack Utama:** Next.js 16 (App Router) • React 19 • TypeScript 5 • Tailwind CSS 4 • Motion for React • Supabase (Database & Storage) • Vercel (Deployment)

---

## 1. Gambaran Arsitektur Sistem

Website WTK dirancang dengan pendekatan **Content-First Hybrid Rendering** menggunakan **Next.js App Router**:

- **Server Components by Default:** Seluruh halaman dan komponen presentasi dirender di server untuk kecepatan muat awal (*TTFB & LCP*) dan kemudahan indeksasi SEO.
- **Client Components Hanya di Titik Interaktif:** Filter portofolio, menu mobile, accordion layanan, animasi `motion/react`, dan formulir inquiry diisolasi sebagai Client Components (`"use client"`) sekecil mungkin.
- **Data Abstraction Layer (`lib/content/`):** Halaman tidak memanggil Supabase atau file statis secara langsung, melainkan melalui fungsi abstraksi (`getProjects()`, `getProjectBySlug()`, `getServices()`, `getStudioInfo()`).
  - **Tahap Awal (Launch cepat & stabil):** Menggunakan typed TypeScript data modules dengan placeholder terstruktur sehingga website langsung berjalan tanpa bergantung pada koneksi database eksternal.
  - **Tahap Skalasi (CMS / Dynamic Content):** Cukup mengaktifkan provider **Supabase** di balik `lib/content/` tanpa mengubah kode UI halaman.

---

## 2. Struktur Folder Proyek

```text
my-next-app/
├── docs/                           # Dokumentasi perencanaan & arsitektur
│   ├── PROJECT_PLAN.md
│   ├── SITEMAP.md
│   ├── DESIGN_SYSTEM.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   └── CONTENT_STRUCTURE.md
├── public/
│   └── images/                     # Aset visual lokal sementara / placeholder SVG
├── src/ (atau app/ di root)
│   ├── app/
│   │   ├── layout.tsx              # Root layout, fonts, MotionConfig, global metadata
│   │   ├── globals.css             # Tailwind v4 @theme design tokens & base styles
│   │   ├── page.tsx                # Homepage (/)
│   │   ├── work/
│   │   │   ├── page.tsx            # Portfolio index (/work)
│   │   │   └── [slug]/
│   │   │       └── page.tsx        # Case study detail (/work/[slug])
│   │   ├── services/
│   │   │   └── page.tsx            # Services & Process (/services)
│   │   ├── studio/
│   │   │   └── page.tsx            # About WTK (/studio)
│   │   ├── contact/
│   │   │   └── page.tsx            # Contact & Inquiry (/contact)
│   │   ├── privacy/
│   │   │   └── page.tsx            # Privacy Policy (/privacy)
│   │   ├── api/
│   │   │   └── inquiries/
│   │   │       └── route.ts        # POST endpoint untuk form project inquiry
│   │   ├── sitemap.ts              # Dynamic XML sitemap
│   │   ├── robots.ts               # Robots.txt rules
│   │   └── not-found.tsx           # Editorial 404 page
│   ├── components/
│   │   ├── ui/                     # Primitives (Container, Button, MediaFrame, Divider, Tag)
│   │   ├── motion/                 # Reveal, MaskText, MotionProvider
│   │   ├── layout/                 # SiteHeader, MobileMenu, SiteFooter
│   │   ├── sections/               # Homepage & page-level sections
│   │   └── work/                   # ProjectCard, PortfolioFilter, CaseStudyGallery
│   ├── data/                       # Typed placeholder data (projects, services, studio)
│   ├── lib/
│   │   ├── content/                # Data access abstraction (static / Supabase adapter)
│   │   ├── supabase/               # Supabase server client (hanya aktif jika env tersedia)
│   │   ├── validation/             # Zod schemas (inquiry form)
│   │   └── seo.ts                  # Metadata builder & JSON-LD generators
│   └── types/                      # TypeScript interfaces (Project, Service, Studio, Inquiry)
└── next.config.ts                  # Image domains, security headers, optimasi build
```

---

## 3. Strategi Rendering & Caching

| Route | Strategi Rendering | Alasan |
| :--- | :--- | :--- |
| `/` | Static / ISR (`revalidate`) | Kecepatan instan, optimal untuk Core Web Vitals |
| `/work` | Static / ISR | Daftar proyek cepat dimuat; filtering dilakukan ringan di client atau via query |
| `/work/[slug]` | Static Generation (`generateStaticParams`) + ISR | Setiap studi kasus langsung terindeks Google dan dimuat sangat cepat |
| `/services`, `/studio`, `/privacy` | Static | Konten jarang berubah, performa maksimal |
| `/contact` | Static Shell + Client Form + API Route | Halaman cepat dimuat; pengiriman brief diproses via `POST /api/inquiries` |

---

## 4. Arsitektur Supabase (Database & Storage — Modular)

Supabase digunakan secara bersih untuk dua kebutuhan utama: **(1) Penyimpanan Project Inquiries** dan **(2) CMS & Media Storage untuk Portofolio** saat tim WTK siap mengelola konten secara dinamis.

### 4.1 Skema Database yang Direkomendasikan

1. **Tabel `inquiries`** (Lead Capture dari `/contact`)
   - `id` (`uuid`, PK, default `gen_random_uuid()`)
   - `full_name` (`text`, not null)
   - `email` (`text`, not null)
   - `company` (`text`)
   - `service_interest` (`text[]`)
   - `budget_range` (`text`, opsional)
   - `timeline` (`text`, opsional)
   - `project_brief` (`text`, not null)
   - `status` (`text`, default `'new'`) — `'new' | 'reviewed' | 'archived'`
   - `created_at` (`timestamptz`, default `now()`)

2. **Tabel `projects`** (Opsional — untuk Portofolio Dinamis)
   - `id` (`uuid`, PK)
   - `slug` (`text`, unique, not null)
   - `title` (`text`, not null)
   - `client_name` (`text`)
   - `year` (`text`)
   - `category` (`text`)
   - `summary` (`text`)
   - `challenge` (`text`)
   - `approach` (`text`)
   - `outcome` (`text`)
   - `deliverables` (`text[]`)
   - `cover_image_url` (`text`)
   - `gallery_blocks` (`jsonb`) — menyimpan susunan layout modular (`full`, `two-col`, `asymmetric`, `quote`)
   - `featured` (`boolean`, default `false`)
   - `sort_order` (`integer`, default `0`)
   - `published` (`boolean`, default `false`)
   - `created_at` / `updated_at` (`timestamptz`)

3. **Supabase Storage Bucket**
   - Bucket publik: `portfolio-media` (dengan kebijakan hanya admin terautentikasi yang dapat upload/edit/hapus, publik hanya read).
   - Domain storage Supabase didaftarkan pada `images.remotePatterns` di `next.config.ts`.

### 4.2 Keamanan (Security & RLS)
- **Row Level Security (RLS)** aktif di seluruh tabel Supabase.
- `inquiries`: Tidak terbuka untuk `SELECT` publik; insert dilakukan melalui Next.js Route Handler (`POST /api/inquiries`) menggunakan `SUPABASE_SERVICE_ROLE_KEY` (server-side only, tidak pernah terekspos ke browser) setelah validasi Zod & pemeriksaan anti-spam (honeypot field).
- `projects`: Publik hanya dapat `SELECT` baris dengan `published = true`.

---

## 5. Arsitektur SEO & Performa

### 5.1 Technical SEO
- **Metadata API (`generateMetadata`):** Title template `%s — PT Warna Timur Kreasindo`, meta description unik per halaman, canonical URL.
- **Open Graph & Twitter Cards:** Gambar OG default (`1200×630`) dan dinamis per studi kasus.
- **Structured Data (JSON-LD):**
  - `Organization` / `ProfessionalService` pada root/homepage (menggunakan placeholder sampai detail resmi WTK diisi).
  - `CreativeWork` pada setiap halaman `/work/[slug]`.
  - `BreadcrumbList` untuk kejelasan struktur URL di mesin pencari.
- **Crawlability:** `app/sitemap.ts` (otomatis mencakup seluruh studi kasus) dan `app/robots.ts`.

### 5.2 Optimasi Performa & Media
- Seluruh foto menggunakan `next/image` dengan prop `sizes` yang akurat sesuai kolom Swiss grid, format otomatis AVIF/WebP, dan `priority` hanya pada gambar *above-the-fold*.
- Font dimuat via `next/font/google` (`display: 'swap'`) untuk mencegah *layout shift* (CLS).
- Paket `motion` diimpor dari `motion/react` dan digunakan hanya di komponen client yang membutuhkan animasi.
- Security headers di `next.config.ts`: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`.

---

## 6. Deployment & Environment (Vercel)

- **Platform:** Vercel (integrasi langsung dengan Git repository).
- **Environment Variables:**
  ```env
  NEXT_PUBLIC_SITE_URL=https://[PLACEHOLDER-DOMAIN-WTK]
  NEXT_PUBLIC_SUPABASE_URL=[OPSIONAL: URL proyek Supabase]
  NEXT_PUBLIC_SUPABASE_ANON_KEY=[OPSIONAL: Anon key Supabase]
  SUPABASE_SERVICE_ROLE_KEY=[OPSIONAL: Server-only key untuk API inquiries]
  ```
- **Workflow CI/CD:** Preview Deployment otomatis untuk setiap Pull Request/branch, Production Deployment setelah verifikasi `next lint` dan `next build`.
