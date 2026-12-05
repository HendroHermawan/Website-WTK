# SEO_REPORT.md — PT Warna Timur Kreasindo (WTK)

> **Tanggal Audit:** 5 Desember 2026  
> **Lingkungan:** `http://localhost:3000` (Production Build Verification)

---

## 1. Status Teknis SEO (Terverifikasi di Browser)

| Elemen SEO | Status | Detail Verifikasi |
| :--- | :--- | :--- |
| **`<title>` & Title Template** | **PASS** | Default: `PT Warna Timur Kreasindo (WTK) — Creative Design Studio`; Template: `%s — PT Warna Timur Kreasindo (WTK)` |
| **Meta Description** | **PASS** | Unik di Homepage, `/work`, dan dinamis per `/work/[slug]` |
| **`metadataBase`** | **PASS (Diperbaiki)** | Dikonfigurasi via `NEXT_PUBLIC_SITE_URL` (build warning hilang total) |
| **Open Graph (`og:title`, `og:description`, `og:image`)** | **PASS (Diperbaiki)** | `og:image` global (`/images/hero-studio.jpg`) + `og:image` khusus per studi kasus |
| **Twitter Card** | **PASS (Diperbaiki)** | `twitter:card = summary_large_image` aktif di root layout |
| **XML Sitemap (`/sitemap.xml`)** | **PASS (Diperbaiki)** | HTTP `200 OK`, valid `<urlset>` berisi `/`, `/work`, dan seluruh 6 `/work/[slug]` |
| **Robots.txt (`/robots.txt`)** | **PASS (Diperbaiki)** | HTTP `200 OK`, mengizinkan `/` dan memblokir `/admin`, `/admin/`, `/api/` + referensi ke `/sitemap.xml` |
| **Admin No-Index** | **PASS** | `/admin` dan `/admin/login` diset `robots: { index: false, follow: false }` |
| **Structured Data (JSON-LD)** | **PASS** | `Organization` di `/` dan `CreativeWork` di setiap `/work/[slug]` |
| **Heading Hierarchy & Semantic HTML** | **PASS** | Satu `<h1>` per halaman, struktur `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` rapi |

---

## 2. Catatan Penting Sebelum Indeksasi Google

1. **Domain Produksi (`NEXT_PUBLIC_SITE_URL`):** Saat ini `/sitemap.xml`, `/robots.txt`, dan `og:image` masih memakai fallback `http://localhost:3000`. Wajib diset ke `https://[domain-resmi-wtk]` sebelum submit ke Google Search Console.
2. **Penggantian Konten DEMO:** Jangan membuka indeksasi publik sebelum studi kasus dan artikel `DEMO` diganti dengan proyek dan narasi asli PT Warna Timur Kreasindo agar mesin pencari tidak mengindeks teks placeholder.
3. **Google Search Console:** Setelah deploy ke domain resmi, verifikasi kepemilikan domain dan kirimkan `https://[domain-resmi-wtk]/sitemap.xml`.
