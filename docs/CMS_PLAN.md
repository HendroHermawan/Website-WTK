# CMS_PLAN.md — Content Management System & Supabase Architecture (WTK)

> **Status:** Menunggu Persetujuan Sebelum Implementasi & Koneksi Layanan Eksternal  
> **Target:** PT Warna Timur Kreasindo (WTK) Admin Dashboard (`/admin`)  
> **Backend:** Supabase (Auth + PostgreSQL Database + Storage) dengan Fallback Otomatis ke Mode DEMO

---

## 1. Prinsip Arsitektur & Fallback Mode DEMO

Website publik (`/`, `/work`, `/work/[slug]`) tidak akan pernah rusak meskipun Supabase belum dikonfigurasi:

- **Content Provider Layer (`lib/cms/repository.ts`):**
  - Jika `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` tersedia dan tabel dapat diakses → data dibaca dari **Supabase** (hanya item berstatus `published` untuk pengunjung publik).
  - Jika environment variables belum diisi → otomatis fallback ke **data DEMO lokal** (`data/projects.ts`, `data/homepage.ts`) tanpa error.
- **Admin Dashboard (`/admin`):**
  - Jika Supabase belum terhubung → menampilkan banner status **Setup Required / Demo Preview** beserta panduan langkah konfigurasi `.env.local` dan menjalankan SQL migration.
  - Jika Supabase sudah terhubung → aktif penuh dengan autentikasi admin dan operasi CRUD real-time.

---

## 2. Skema Database Supabase (PostgreSQL + RLS)

Seluruh skema akan disediakan sebagai file SQL terversi di `supabase/migrations/001_wtk_cms.sql` dan `supabase/seed.sql`.

### 2.1 Daftar Tabel
1. **`admin_users`** — Daftar whitelist admin yang diizinkan mengelola CMS
   - `user_id` (`uuid`, PK, references `auth.users(id)` on delete cascade)
   - `email` (`text`, unique, not null)
   - `role` (`text`, check `in ('super_admin', 'editor')`, default `'editor'`)
   - `created_at` (`timestamptz`)
2. **`projects`** — Portofolio & detail lengkap Case Study
   - `id` (`uuid`, PK), `slug` (`text`, unique, not null), `sort_order` (`int`)
   - `title`, `client_name`, `sector`, `category` (`Branding | Graphic Design | Photography | Videography | Illustration | Digital Campaign`), `year`
   - `summary`, `overview`, `background_challenge` (`jsonb` array), `creative_strategy` (`jsonb`), `visual_exploration` (`jsonb`), `final_outcome` (`jsonb`), `deliverables` (`text[]`), `gallery` (`jsonb`)
   - `cover_image_url`, `cover_alt`, `aspect` (`16/10 | 4/5`), `featured` (`boolean`)
   - `seo_title`, `seo_description`, `seo_og_image`
   - `status` (`'draft' | 'published'`, default `'draft'`), `is_demo` (`boolean`, default `false`)
   - `created_at`, `updated_at`
3. **`services`** — Daftar layanan studio (Brand Identity, Graphic Design, Photography, Videography, Illustration, Digital Marketing)
   - `id` (`uuid`, PK), `index_code`, `title`, `summary`, `deliverables` (`text[]`), `sort_order` (`int`)
   - `status` (`'draft' | 'published'`), `updated_at`
4. **`journal_articles`** — Artikel & insight kreatif
   - `id` (`uuid`, PK), `slug` (`text`, unique), `title`, `category`, `published_label`, `read_time`
   - `excerpt`, `body` (`jsonb` array paragraf), `cover_image_url`, `cover_alt`
   - `seo_title`, `seo_description`, `seo_og_image`
   - `status` (`'draft' | 'published'`), `created_at`, `updated_at`
5. **`site_settings`** — Singleton row (`id = 1`) untuk Kontak, Profil Studio & Global SEO
   - `legal_name`, `short_name`, `tagline`, `email`, `phone`, `address`, `operating_hours`
   - `socials` (`jsonb`: Instagram, LinkedIn, Behance, dll.)
   - `seo_site_title`, `seo_title_template`, `seo_default_description`, `seo_default_og_image`, `canonical_url`
   - `updated_at`
6. **`media_assets`** — Indeks metadata gambar yang diunggah ke Supabase Storage
   - `id` (`uuid`, PK), `file_name`, `storage_path` (unique), `public_url`, `alt_text`, `mime_type`, `size_bytes`, `uploaded_by`, `created_at`
7. **`inquiries`** — Pesan masuk dari formulir *Start a Project*
   - `id` (`uuid`, PK), `full_name`, `email`, `company`, `services` (`text[]`), `project_brief`, `status` (`'new' | 'reviewed' | 'archived'`), `created_at`

### 2.2 Supabase Storage Bucket
- Bucket: `wtk-media` (public read untuk rendering `next/image`, upload/update/delete hanya untuk admin terautentikasi yang terdaftar di `admin_users`).
- Pembatasan file: hanya `image/jpeg`, `image/png`, `image/webp`, `image/avif` dengan batas ukuran maksimal `5MB`.

---

## 3. Arsitektur Keamanan

1. **Autentikasi Aman (`@supabase/ssr`):**
   - Login admin di `/admin/login` menggunakan Supabase Auth (Email + Password) dengan sesi disimpan dalam **HTTP-only cookies** (bukan `localStorage`).
   - Next.js Middleware/Proxy memeriksa sesi dan memverifikasi keanggotaan user di tabel `admin_users` sebelum mengizinkan akses ke seluruh route `/admin/*`.
2. **Row Level Security (RLS) Aktif di Semua Tabel:**
   - Fungsi helper SQL `public.is_wtk_admin()` memeriksa `exists (select 1 from public.admin_users where user_id = auth.uid())`.
   - **Publik (anon):** hanya `SELECT` pada baris dengan `status = 'published'` (dan `site_settings` untuk info publik). Tidak ada akses `INSERT/UPDATE/DELETE` dari publik kecuali `inquiries` melalui Server Route Handler tervalidasi.
   - **Admin terautentikasi:** penuh `SELECT/INSERT/UPDATE/DELETE` pada seluruh tabel CMS & bucket `wtk-media`.
3. **Zero Secret Key di Frontend:**
   - Hanya `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` yang boleh diakses browser.
   - `SUPABASE_SERVICE_ROLE_KEY` (opsional, hanya untuk route server khusus jika diperlukan) tidak pernah memakai prefix `NEXT_PUBLIC_`.
4. **Validasi Input Menyeluruh (Zod):**
   - Seluruh form & Server Actions / Route Handlers divalidasi ketat dengan skema `zod` (slug format, URL gambar, panjang teks, enum kategori & status `draft | published`, sanitasi input).
5. **Backup & Dokumentasi Database:**
   - Fitur **Export JSON Backup** sekali klik dari `/admin` (mengunduh snapshot seluruh `projects`, `services`, `journal_articles`, dan `site_settings`).
   - Dokumentasi lengkap di `docs/DATABASE_CMS.md` mencakup panduan setup Supabase, menjalankan migration, menambahkan admin pertama, serta prosedur backup/restore PostgreSQL (`pg_dump` / Supabase scheduled backups).

---

## 4. Struktur Halaman Admin Dashboard (`/admin`)

Desain `/admin` tetap mewarisi karakter **minimalist Swiss editorial** WTK (bersih, kontras tinggi, cepat digunakan):

| Route | Fitur |
| :--- | :--- |
| `/admin/login` | Halaman login admin (email & password) + pesan error aman |
| `/admin` | **Dashboard Overview** — Ringkasan jumlah Published/Draft (Portfolio, Services, Journal, Media, Inquiries), status koneksi Supabase/Demo, tombol cepat & Export Backup JSON |
| `/admin/portfolio` | **Manage Portfolio** — Daftar proyek, filter kategori & status, toggle cepat `Published / Draft` & `Featured`, hapus proyek, tombol tambah proyek |
| `/admin/portfolio/[id]` | **Manage Project Detail** — Editor lengkap: Overview, Background & Challenge, Creative Strategy, Visual Exploration, Final Outcome, Deliverables, Gallery Builder, Cover Image picker, & SEO per proyek |
| `/admin/services` | **Manage Services** — CRUD layanan, daftar deliverables, urutan tampil, status `Published / Draft` |
| `/admin/journal` | **Manage Journal / Articles** — Daftar & editor artikel (judul, slug, kategori, read time, cover image, excerpt, paragraf isi, SEO metadata, status `Published / Draft`) |
| `/admin/media` | **Manage Images** — Upload ke Supabase Storage (`wtk-media`), preview grid, edit alt-text, copy URL, hapus aset |
| `/admin/contact` | **Manage Contact Information** — Edit nama legal, email, telepon, alamat studio, jam operasional, dan kanal media sosial |
| `/admin/seo` | **SEO Metadata Management** — Kelola Global SEO (title template, default meta description, default OG image, canonical URL) + ringkasan kelengkapan SEO per proyek & artikel |

---

## 5. Tahapan Implementasi (Setelah Persetujuan)

1. **Tahap 1 — Dependencies & Database Artifacts:** Install `@supabase/supabase-js`, `@supabase/ssr`, dan `zod`; buat `supabase/migrations/001_wtk_cms.sql`, `supabase/seed.sql`, `.env.example`, dan `docs/DATABASE_CMS.md`.
2. **Tahap 2 — Supabase Clients, Auth Guard & Fallback Repository:** Buat `lib/supabase/` (browser/server/middleware), `lib/validation/` (Zod schemas), dan `lib/cms/repository.ts` (otomatis baca Supabase jika aktif, fallback ke DEMO jika belum dikonfigurasi).
3. **Tahap 3 — Admin Shell, Login & Overview:** Bangun `/admin/login`, proteksi route admin, layout sidebar Swiss editorial, `/admin` overview, dan tombol Export Backup JSON.
4. **Tahap 4 — CRUD Modules:** Bangun `/admin/portfolio`, `/admin/portfolio/[id]`, `/admin/services`, `/admin/journal`, `/admin/media`, `/admin/contact`, dan `/admin/seo` lengkap dengan status `Publish / Draft` dan validasi Zod.
5. **Tahap 5 — Integrasi ke Public Site & Verifikasi:** Hubungkan Homepage, `/work`, dan `/work/[slug]` ke `lib/cms/repository.ts`, jalankan `lint`, `build`, dan browser testing (termasuk uji fallback mode DEMO dan proteksi route `/admin`).
