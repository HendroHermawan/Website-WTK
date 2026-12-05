# PROJECT_PLAN.md — PT Warna Timur Kreasindo (WTK)

> **Status:** Draft untuk Review (Pre-Coding Phase)  
> **Klien / Entitas:** PT Warna Timur Kreasindo (WTK)  
> **Jenis Produk:** Corporate & Creative Design Studio Website  
> **Catatan Data:** Seluruh informasi perusahaan, klien, penghargaan, dan proyek yang belum tersedia ditandai menggunakan `[PLACEHOLDER: ...]`. Tidak ada data fiktif yang digunakan.

---

## 1. Analisis Kebutuhan Website

### 1.1 Tujuan Bisnis & Strategis
Website PT Warna Timur Kreasindo (WTK) dirancang bukan sekadar sebagai brosur digital, melainkan sebagai **editorial showcase & business acquisition engine** dengan empat fungsi utama:

1. **Brand Positioning & Credibility** — Memposisikan WTK sebagai creative design studio kelas premium yang setara dengan standar agensi desain internasional, dengan pendekatan editorial dan ketelitian ala desain Swiss.
2. **Portfolio & Case Study Authority** — Menyajikan karya bukan hanya sebagai galeri gambar, tetapi sebagai studi kasus strategis (konteks masalah → pendekatan kreatif → eksekusi → dampak/hasil) untuk meyakinkan pengambil keputusan korporasi.
3. **Service Clarity** — Menjelaskan kapabilitas dan lingkup layanan studio secara ringkas, terstruktur, dan mudah dipahami oleh klien bisnis maupun korporasi.
4. **Lead Generation (B2B & Korporasi)** — Mengarahkan calon klien dari eksplorasi karya menuju konsultasi/briefing proyek melalui alur kontak yang profesional dan minim friksi.

### 1.2 Target Audiens
| Segmen Audiens | Profil / Peran | Tujuan Saat Mengunjungi Website | Kebutuhan Utama |
| :--- | :--- | :--- | :--- |
| **Corporate Decision Makers** | C-Level, VP Marketing, Brand Director, Corporate Communications | Menilai kapabilitas strategis, kematangan studio, dan kesesuaian untuk proyek berskala besar | Studi kasus mendalam, kejelasan layanan, profil studio profesional, kontak bisnis langsung |
| **Business Owners & Founders** | Pendiri bisnis menengah–atas, startup growth-stage | Mencari partner branding, desain visual, atau pengalaman digital yang elevatif | Portofolio relevan, proses kerja yang jelas, kemudahan mengajukan inquiry |
| **Procurement & Marketing Teams** | Brand Manager, Procurement, Project Lead | Mengumpulkan informasi awal untuk RFP / pitch / vendor shortlisting | Company overview, kapabilitas terstruktur, daftar layanan, opsi kontak / pengajuan brief |
| **Creative Talent & Partners** | Desainer, art director, kolaborator, media | Memahami kultur, standar estetika, dan filosofi kerja WTK | Identitas visual yang kuat, editorial journal/insights (opsional), info kontak/kolaborasi |

### 1.3 Kebutuhan Fungsional (Functional Requirements)
- **FR-01 — Editorial Homepage:** Menampilkan positioning WTK, kurasi proyek unggulan (*Selected Works*), ringkasan layanan/kapabilitas, filosofi studio, serta ajakan kolaborasi (*CTA*).
- **FR-02 — Filterable Portfolio Index:** Halaman daftar proyek dengan filter kategori layanan (mis. `[PLACEHOLDER: Kategori Layanan]`) dan tampilan visual berskala besar.
- **FR-03 — Editorial Case Study Pages:** Halaman detail studi kasus per proyek dengan komposisi visual modular, narasi terstruktur, metadata proyek, dan navigasi ke proyek berikutnya (*Next Project*).
- **FR-04 — Studio & Capabilities:** Halaman profil studio (visi, pendekatan, kepemimpinan/tim, daftar klien/mitra) serta halaman layanan/kapabilitas secara terpisah atau terintegrasi rapi.
- **FR-05 — Project Inquiry & Contact:** Formulir inquiry proyek yang terstruktur (jenis layanan, estimasi timeline/ruang lingkup opsional, detail brief) dengan validasi, umpan balik status pengiriman, serta penyimpanan data (Supabase / email notification).
- **FR-06 — Content Management Readiness:** Struktur data yang bersih (dimulai dari typed data layer / MDX / Supabase-ready) sehingga konten portofolio dan studi kasus mudah diperbarui tanpa merombak layout.
- **FR-07 — SEO & Social Sharing:** Metadata dinamis per halaman, Open Graph images, sitemap XML, robots.txt, dan structured data (JSON-LD `Organization`, `CreativeWork`).

### 1.4 Kebutuhan Non-Fungsional (Non-Functional Requirements)
- **Performa:** Target Core Web Vitals hijau (LCP < 2.5s, CLS < 0.05, INP < 200ms) meskipun menampilkan fotografi beresolusi tinggi melalui optimasi gambar Next.js (`next/image`, AVIF/WebP, priority loading terkontrol).
- **Responsivitas:** Pengalaman editorial tetap utuh di desktop lebar (`1440px+`), laptop (`1280px`), tablet (`768px–1024px`), hingga mobile (`375px+`).
- **Aksesibilitas:** Memenuhi prinsip WCAG 2.1 AA (kontras warna memadai, navigasi keyboard, `prefers-reduced-motion` pada animasi, semantik HTML yang benar).
- **Skalabilitas & Maintainability:** Berbasis TypeScript ketat, komponen modular, dan design tokens terpusat di Tailwind CSS v4.

---

## 2. Ringkasan Creative Direction

- **Konsep Utama:** *"Editorial Clarity & Swiss Precision"* — Website diperlakukan layaknya publikasi cetak/monograf desain modern yang diterjemahkan ke medium digital.
- **Karakter Visual:**
  - Komposisi asimetris yang disiplin di atas grid 12 kolom.
  - Tipografi sans-serif neo-grotesque yang tegas dengan skala besar untuk judul editorial, dipadukan detail monospaced/micro-label untuk indeks, tahun, dan kategori.
  - Whitespace luas agar fotografi dan karya klien menjadi pusat perhatian tanpa gangguan dekoratif.
  - Garis tipis (*hairline rules* `1px`) sebagai struktur pemisah konten, menggantikan kartu berat dengan drop-shadow berlebihan.
  - Transisi halus, terukur, dan berbasis fisika (*sophisticated restraint*) — bukan animasi mencolok yang mengganggu keterbacaan.

*(Detail lengkap tersedia di `DESIGN_SYSTEM.md`.)*

---

## 3. Tahapan Implementasi (Implementation Roadmap)

Implementasi dibagi ke dalam **6 fase terukur** agar setiap tahap dapat di-review sebelum melangkah ke tahap berikutnya.

### Fase 1 — Foundation & Design System Setup
- Pembersihan template default Next.js.
- Konfigurasi tipografi (`next/font`), palet warna, spacing, dan design tokens pada Tailwind CSS v4 (`globals.css`).
- Pembangunan fondasi layout: Container, Swiss Grid primitives, Section spacing, Hairline dividers.
- Pembangunan komponen dasar UI: `Button`, `LinkArrow`, `Tag`, `MediaFrame`, `Typography` primitives.
- Setup konfigurasi `Motion` (`MotionConfig` dengan dukungan `reducedMotion="user"`).

### Fase 2 — Global Navigation, Shell & Data Layer
- Pembangunan `SiteHeader` (minimalist sticky header + full-screen/drawer mobile menu) dan `SiteFooter` (editorial grid footer).
- Pembuatan schema TypeScript (`types/project.ts`, `types/service.ts`, `types/studio.ts`) dan data placeholder terstruktur (`data/`).
- Setup utilitas SEO dasar (`metadata` global, `sitemap.ts`, `robots.ts`, JSON-LD helper).

### Fase 3 — Homepage (Editorial Flagship)
- Implementasi seluruh section Homepage sesuai `CONTENT_STRUCTURE.md`:
  1. Editorial Hero & Visual Statement
  2. Studio Introduction / Positioning Statement
  3. Selected Works (Featured Case Studies dengan komposisi asimetris)
  4. Capabilities / Services Overview (interaktif & bersih)
  5. Studio Ethos / Approach & Client Roster Placeholder
  6. Pre-Footer Inquiry CTA
- Integrasi transisi scroll halus dan reveal tipografi/media.

### Fase 4 — Core Pages (Work, Case Study, Services, Studio)
- Halaman **Work (`/work`)** dengan filter kategori berbasis URL search params atau state yang bersih.
- Halaman **Case Study Detail (`/work/[slug]`)** dengan layout editorial modular (hero media, project metadata grid, challenge/approach/outcome, full-bleed & 2-column visual gallery, credits, next project navigator).
- Halaman **Studio (`/studio`)** (profil WTK, filosofi, kepemimpinan/tim, klien/mitra, penghargaan — seluruhnya berbasis placeholder terstruktur).
- Halaman **Services (`/services`)** (rincian disiplin layanan, deliverables, dan proses kerja).

### Fase 5 — Contact, Inquiry Flow & Backend Integration
- Halaman **Contact (`/contact`)** dengan informasi kontak studio dan formulir project inquiry tervalidasi (React + Zod).
- Route Handler Next.js (`app/api/inquiries/route.ts`) dengan arsitektur siap integrasi **Supabase** (tabel `inquiries`) + proteksi spam dasar (honeypot & rate limiting ringan).
- Halaman legal/utility (`Privacy Policy`, `404 Not Found` bergaya editorial).

### Fase 6 — Polish, SEO, Performance & Deployment Readiness
- Audit Core Web Vitals, optimasi `next/image`, preload font, dan pengecekan `prefers-reduced-motion`.
- Audit aksesibilitas (kontras, fokus keyboard, heading hierarchy, ARIA).
- Audit SEO teknis (OG tags, canonical URLs, JSON-LD, sitemap).
- Uji build produksi (`next build`) dan persiapan deployment ke **Vercel** (termasuk environment variables untuk Supabase jika diaktifkan).

---

## 4. Kriteria Keberhasilan (Definition of Done)
- Seluruh halaman inti responsif di mobile, tablet, dan desktop tanpa overflow horizontal.
- Tidak ada teks fiktif mengenai klaim perusahaan/klien/penghargaan (hanya placeholder jelas sampai konten asli diisi).
- `npm.cmd run build` dan `npm.cmd run lint` lulus tanpa error.
- Pengalaman visual konsisten dengan standar desain editorial Swiss yang ditetapkan di `DESIGN_SYSTEM.md`.
