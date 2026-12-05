# PERFORMANCE_REPORT.md — PT Warna Timur Kreasindo (WTK)

> **Tanggal Pengujian:** 5 Desember 2026  
> **Stack:** Next.js 16.5.0 (Turbopack, Cache Components, Partial Prefetching) • React 19.3.1 • Tailwind CSS 4.3.3 • Motion for React

---

## 1. Hasil Build & Rendering Architecture

Pengujian dilakukan pada **production build** (`npm.cmd run build` & `npm.cmd run start`):

- **Kompilasi Turbopack:** `1125ms`
- **TypeScript Check:** `2.5s` (0 error)
- **Static Page Generation (21 routes):** `1098ms` (0 warning)
- **Server Cold Start (`next start`):** `277ms`

### Distribusi Strategi Rendering
| Route | Mode Rendering | Implikasi Performa |
| :--- | :--- | :--- |
| `/` | `○ Static` | TTFB minimal, siap disajikan langsung dari Vercel Edge CDN |
| `/work` | `○ Static` | Instan, filtering kategori dilakukan di client tanpa round-trip server |
| `/work/[slug]` (6 halaman) | `○ Static` (`generateStaticParams`) | Seluruh studi kasus sudah ter-prerender saat build |
| `/sitemap.xml`, `/robots.txt`, `/_not-found` | `○ Static` | Respon instan tanpa beban fungsi serverless |
| `/admin`, `/admin/login` | Static shell + `<Suspense>` dynamic gate | Tidak membebani bundle halaman publik |
| `/api/*` | `ƒ Dynamic` | Hanya dieksekusi saat submit form atau operasi CMS |

---

## 2. Optimasi Media & Aset

- **Next.js Image Optimization (`next/image`):**
  - Konfigurasi `images.formats: ["image/avif", "image/webp"]` aktif di `next.config.ts`.
  - Seluruh gambar menggunakan prop `sizes` yang disesuaikan dengan lebar kolom Swiss grid agar perangkat mobile tidak mengunduh resolusi desktop.
  - `priority` hanya diterapkan pada gambar hero *above-the-fold* (menghindari persaingan bandwidth dengan gambar di bawah lipatan).
  - Seluruh container media memiliki rasio aspek eksplisit (`aspect-[16/10]`, `aspect-[4/5]`, `aspect-[4/3]`, `aspect-[21/10]`) sehingga mencegah **Cumulative Layout Shift (CLS)**.
- **Tipografi (`next/font/google`):**
  - `Inter` dan `IBM Plex Mono` di-self-host otomatis oleh Next.js saat build dengan `display: "swap"` (zero external font blocking request saat runtime).

---

## 3. Performa Animasi & Interaksi

- Seluruh animasi (`EditorialImage`, `Reveal`, `SubtleParallax`, `TopRouteLoader`, `EditorialCursor`) hanya menganimasikan properti **GPU-composited** (`transform`, `opacity`, `clip-path`).
- `EditorialCursor` otomatis **tidak diaktifkan** pada perangkat layar sentuh / mobile (`(hover: hover) and (pointer: fine)`), menghemat listener event di mobile.
- Seluruh animasi menghormati `prefers-reduced-motion: reduce` melalui `<MotionConfig reducedMotion="user">` dan `useReducedMotion()`.

---

## 4. Rekomendasi Pasca-Deploy (Produksi Vercel)

1. Jalankan **Google Lighthouse** pada URL produksi HTTPS (Vercel) untuk mengukur metrik jaringan nyata (LCP, INP, CLS, TTFB).
2. Aktifkan **Vercel Speed Insights** untuk memantau Core Web Vitals dari pengguna nyata di Indonesia.
3. Pastikan gambar asli yang nantinya diunggah ke Supabase Storage (`wtk-media`) berukuran optimal (lebar `1600px–2000px`, di bawah `500KB–1MB` sebelum dioptimasi ulang oleh `next/image`).
