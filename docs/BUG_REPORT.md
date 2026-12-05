# BUG_REPORT.md — PT Warna Timur Kreasindo (WTK)

> **Tanggal Audit:** 5 Desember 2026  
> **Total Temuan:** 7 (5 Teknis — **Semua Diperbaiki & Terverifikasi**; 2 Pre-Launch Operational Blockers — **Menunggu Data & Konfigurasi Produksi dari Klien**)

---

## 1. Masalah Teknis yang Ditemukan & Telah Diperbaiki (RESOLVED)

| ID | Severity | Area | Deskripsi Masalah | Perbaikan & Verifikasi | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-001** | **Critical** | SEO | `/sitemap.xml` mengembalikan HTTP `404 Not Found`. | Menambahkan `app/sitemap.ts` yang men-generate XML sitemap dinamis untuk `/`, `/work`, dan seluruh `/work/[slug]`. Terverifikasi HTTP `200 OK` di browser. | **FIXED** |
| **BUG-002** | **Critical** | SEO / Security | `/robots.txt` mengembalikan HTTP `404 Not Found`, sehingga tidak ada arahan crawl dan proteksi indeksasi untuk `/admin` & `/api/`. | Menambahkan `app/robots.ts` (`Disallow: /admin`, `/api/`, plus `Sitemap` URL). Terverifikasi HTTP `200 OK` di browser. | **FIXED** |
| **BUG-003** | **High** | Security | Response HTTP belum menyertakan header keamanan standar (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`). | Menambahkan konfigurasi `headers()` pada `next.config.ts`. Seluruh 4 header terverifikasi hadir pada response dokumen `/`. | **FIXED** |
| **BUG-004** | **Medium** | SEO / Build | `next build` mengeluarkan peringatan `metadataBase property in metadata export is not set`, serta belum ada `og:image` default & `twitter:card`. | Menambahkan `metadataBase`, `openGraph.images`, dan `twitter` card di `app/layout.tsx`. Build lulus dengan **0 warning** dan tag terverifikasi di DOM. | **FIXED** |
| **BUG-005** | **Medium** | UX / A11y | Belum ada halaman `404` kustom bergaya editorial WTK dan belum ada tautan *Skip to main content* untuk navigasi keyboard. | Membuat `app/not-found.tsx` dan menambahkan skip-link `#main-content` di `app/layout.tsx` + `<main id="main-content">`. Keduanya terverifikasi di browser. | **FIXED** |

*(Catatan: Bug interaksi sebelumnya dari tahap visual refinement — pil kursor `VIEW` tertinggal pasca navigasi, header mobile overlay, dan lebar header mobile `/admin` — juga sudah diperbaiki dan terverifikasi bersih pada audit ini.)*

---

## 2. Pre-Launch Blockers Terbuka (OPEN — Menunggu Input Klien / Produksi)

Masalah berikut **bukan bug kode**, melainkan prasyarat wajib sebelum website diluncurkan ke publik:

| ID | Severity | Area | Deskripsi | Tindakan yang Diperlukan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BLK-001** | **Critical (Launch)** | Config / Backend | Environment variables produksi (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) belum dikonfigurasi. Akibatnya URL sitemap/OG masih `localhost:3000` dan CMS/Inquiry berjalan di **DEMO fallback mode**. | Buat proyek Supabase, jalankan `supabase/migrations/001_wtk_cms.sql`, daftarkan admin di `public.admin_users`, dan pasang env vars di Vercel. | **OPEN** |
| **BLK-002** | **Critical (Launch)** | Content | Informasi kontak (`email`, `phone`, `address`), tautan media sosial footer (saat ini mengarah ke `/#contact`), serta 6 studi kasus & 3 artikel journal masih menggunakan konten `DEMO / Placeholder`. | Ganti seluruh placeholder dengan data resmi PT Warna Timur Kreasindo melalui `/admin` setelah Supabase terhubung. | **OPEN** |
