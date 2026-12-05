# WEBSITE_AUDIT.md — PT Warna Timur Kreasindo (WTK)

> **Tanggal Audit:** 5 Desember 2026  
> **Lingkungan Pengujian:** Next.js 16.5.0 Production Server (`http://localhost:3000`, `next build` + `next start`)  
> **Peran Audit:** Senior QA Engineer & Website Performance Specialist  
> **Status Kesiapan Produksi:** **BELUM SIAP PELUNCURAN PUBLIK (READY FOR STAGING / PRE-PRODUCTION ONLY)**  
> **Alasan:** Secara teknis, performa, responsivitas, dan keamanan aplikasi telah lulus seluruh pengujian (0 error). Namun, terdapat **2 blocker peluncuran produksi** yang bersifat non-teknis/konfigurasi: (1) variabel lingkungan produksi & Supabase belum dihubungkan (URL canonical/sitemap masih `localhost:3000` dan CMS masih di mode DEMO), serta (2) konten perusahaan, kontak, tautan media sosial, dan studi kasus masih menggunakan data `DEMO / Placeholder`.

---

## 1. Ringkasan Hasil Pemeriksaan 15 Poin

| No | Area Audit | Status | Hasil Verifikasi |
| :- | :--- | :--- | :--- |
| 1 | Seluruh halaman dapat dibuka | **PASS** | `/`, `/work`, 6× `/work/[slug]`, `/admin/login`, `/admin`, `/sitemap.xml`, `/robots.txt` semuanya HTTP `200 OK`; URL tak dikenal merender custom editorial `404`. |
| 2 | Tidak ada broken links | **PASS (Catatan)** | Seluruh tautan internal navigasi, kartu proyek, *Next Case Study*, dan footer aktif tanpa 404. *(Catatan: tautan sosial media footer masih diarahkan ke `/#contact` menunggu URL resmi WTK.)* |
| 3 | Semua tombol berfungsi | **PASS** | CTA Hero, *Start a Project*, accordion 6 layanan, filter kategori, modal artikel journal, *Back to top*, menu mobile, *Export JSON Backup*, dan seluruh tab CMS teruji berfungsi. |
| 4 | Form kontak dapat digunakan | **PASS** | Formulir *Start a Project* tervalidasi Zod + honeypot anti-spam, mengirim `POST /api/inquiries` (HTTP `200`), dan menampilkan konfirmasi sukses. |
| 5 | Portfolio filtering berfungsi | **PASS** | Filter 6 kategori (`Branding`, `Graphic Design`, `Photography`, `Videography`, `Illustration`, `Digital Campaign`) + `All` berjalan mulus dengan transisi tab aktif. |
| 6 | Tampilan desktop, tablet & mobile | **PASS** | Terverifikasi di `1440×900` (desktop), `768×1024` (tablet), dan `390×844` (mobile) dengan **0 horizontal overflow**. |
| 7 | Gambar teroptimasi | **PASS** | Seluruh gambar menggunakan `next/image` dengan format `AVIF/WebP` aktif di `next.config.ts`, `sizes` responsif, dan `priority` hanya untuk hero *above-the-fold*. |
| 8 | SEO title & meta description | **PASS** | Title, title template, meta description, `metadataBase`, `og:image`, `twitter:card`, dan JSON-LD (`Organization`, `CreativeWork`) terverifikasi. |
| 9 | Sitemap XML | **PASS (Diperbaiki)** | Awalnya 404 → sudah dibuat [app/sitemap.ts](file:///C:/Users/Lenovo/.gemini/antigravity/scratch/my-next-app/app/sitemap.ts), kini HTTP `200` valid XML mencakup `/`, `/work`, dan 6 `/work/[slug]`. |
| 10 | Robots.txt | **PASS (Diperbaiki)** | Awalnya 404 → sudah dibuat [app/robots.ts](file:///C:/Users/Lenovo/.gemini/antigravity/scratch/my-next-app/app/robots.ts), kini HTTP `200`, memblokir `/admin` & `/api/`, serta menunjuk ke `/sitemap.xml`. |
| 11 | Accessibility | **PASS (Diperbaiki)** | Ditambahkan *Skip to main content* (`#main-content`), heading hierarchy rapi, `aria-expanded`/`aria-modal`/`role="tablist"`, dan dukungan penuh `prefers-reduced-motion`. |
| 12 | Keamanan konfigurasi | **PASS (Diperbaiki)** | Header keamanan HTTP (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) aktif, tidak ada secret key di frontend, validasi Zod di server, dan RLS SQL siap dijalankan. |
| 13 | Loading performance | **PASS** | Seluruh halaman publik statically prerendered (`○ Static`), server siap dalam `~277ms`, kompilasi Turbopack `~1.1s`, 0 warning build. |
| 14 | Error pada browser console | **PASS** | **0 console errors** dan **0 failed requests** pada seluruh rute yang diuji. |
| 15 | Responsivitas seluruh komponen | **PASS** | Header, grid asimetris, modal/drawer, accordion, footer, serta 7 tab CMS `/admin` responsif tanpa clipping atau overflow. |

---

## 2. Syarat Wajib Sebelum Go-Live ke Produksi (Launch Gate)

Website baru boleh dinyatakan **SIAP PRODUKSI** setelah item berikut diselesaikan:

1. **[CRITICAL — Konfigurasi Produksi]** Mengatur environment variables produksi di Vercel:
   - `NEXT_PUBLIC_SITE_URL=https://[domain-resmi-wtk]`
   - `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`
2. **[CRITICAL — Database & Admin Auth]** Menjalankan `supabase/migrations/001_wtk_cms.sql` pada proyek Supabase produksi dan mendaftarkan akun admin resmi di `public.admin_users`.
3. **[CRITICAL — Konten Resmi]** Mengganti seluruh data `DEMO / Placeholder` (email, telepon, alamat, URL media sosial, proyek portofolio, dan artikel journal) melalui `/admin` atau `data/`.
