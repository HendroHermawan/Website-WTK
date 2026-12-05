# DESIGN_SYSTEM.md — PT Warna Timur Kreasindo (WTK)

> **Arah Estetika:** Premium Creative Agency • Minimalist Editorial Design • Modern Swiss Design Influence  
> **Filosofi Desain:** *Restraint is luxury.* Setiap elemen memiliki alasan struktural. Ruang kosong (*whitespace*), skala tipografi, dan komposisi fotografi bekerja sebagai elemen utama—bukan ornamen.

---

## 1. Creative Direction & Visual Principles

1. **Swiss Modular Precision:** Tata letak bertumpu pada grid 12 kolom yang tegas, alignment konsisten, dan penggunaan garis tipis `1px` (*hairline rules*) untuk membentuk struktur editorial.
2. **Editorial Hierarchy:** Kontras tajam antara judul berukuran besar (*Display*) dengan metadata berukuran kecil (`11px–12px` uppercase/monospace) menciptakan ritme visual seperti majalah arsitektur dan monograf desain.
3. **Photography-First Canvas:** Warna latar netral hangat/bersih menjaga agar fotografi dan karya klien tetap menjadi fokus utama tanpa bersaing dengan warna UI.
4. **Asymmetric Balance:** Proyek pada *Selected Works* dan galeri studi kasus menggunakan variasi rasio aspek (`16:10`, `4:5`, `1:1`, full-bleed) agar halaman terasa dikurasi secara art-directed, bukan seperti template grid yang seragam.
5. **Measured Motion:** Animasi menggunakan kurva easing halus (*architectural ease*), durasi terkontrol (`0.4s–0.8s`), dan menghormati `prefers-reduced-motion`.

---

## 2. Color System (Design Tokens)

Palet dirancang sangat disiplin: **90% netral arsitektural**, **8% struktur/surface**, **2% aksen terukur**. *(Catatan: Jika WTK sudah memiliki warna korporat resmi, token `--color-accent` dapat disesuaikan tanpa mengubah sistem.)*

### 2.1 Light Mode (Primary Editorial Theme)
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--color-bg` | `#F7F6F3` | Latar utama (off-white hangat editorial, lebih lembut dari `#FFFFFF` murni) |
| `--color-surface` | `#EFECE6` | Latar sekunder (placeholder media, subtle surface, section contrast) |
| `--color-surface-elevated` | `#FFFFFF` | Input form, panel fokus |
| `--color-ink` | `#111111` | Teks utama, headline, elemen grafis utama (kontras tinggi > 15:1) |
| `--color-ink-secondary` | `#52524E` | Paragraf pendukung, deskripsi proyek (kontras > 7:1) |
| `--color-ink-muted` | `#8A8A84` | Metadata, nomor indeks, caption, label pasif |
| `--color-border` | `#DCD9D0` | Hairline divider `1px`, batas grid, garis tabel/form |
| `--color-border-strong` | `#111111` | Garis aksen aktif, underline hover, fokus input |
| `--color-accent` | `#B84A27` *(Placeholder)* | Aksen terukur (*terracotta / vermilion timur* — selaras dengan nuansa "Warna Timur", dapat diganti dengan warna brand resmi WTK) |
| `--color-error` | `#B42318` | Validasi error pada formulir |
| `--color-success` | `#1F6B48` | Konfirmasi sukses pengiriman inquiry |

### 2.2 Dark Editorial Band (Kontras Section Tertentu)
Digunakan secara selektif (mis. pada *Pre-Footer CTA* atau *Case Study Showcase Band*):
- `--color-dark-bg`: `#0E0E0D`
- `--color-dark-surface`: `#1A1A18`
- `--color-dark-ink`: `#F5F4F0`
- `--color-dark-muted`: `#9E9D96`
- `--color-dark-border`: `#2C2C29`

---

## 3. Typography System

### 3.1 Font Pairing (Google Fonts via `next/font`)
- **Primary Display & Body Sans:** `Plus Jakarta Sans` atau `Inter` *(rekomendasi utama: **Inter** untuk ketajaman Swiss neo-grotesque pada body & UI, atau **Space Grotesk / Syne / Plus Jakarta Sans** jika ingin sedikit karakter lebih ekspresif — rekomendasi default paling aman & timeless untuk Swiss editorial: **Inter** untuk display & body, dipadukan **IBM Plex Mono** untuk metadata/indeks).*
- **Technical / Editorial Metadata:** `IBM Plex Mono` (untuk indeks `01`, tahun `2026`, kategori proyek, dan caption teknis).

### 3.2 Type Scale (Fluid Responsive)
| Role | Desktop Size | Mobile Size | Line Height | Letter Spacing | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Display XL` (Hero) | `clamp(3.25rem, 6.5vw, 6rem)` (`52–96px`) | `2.5rem` (`40px`) | `0.98` | `-0.035em` | `500` (Medium) |
| `Display L` (Page Title) | `clamp(2.5rem, 4.5vw, 4.25rem)` (`40–68px`) | `2.125rem` (`34px`) | `1.04` | `-0.03em` | `500` |
| `Heading H2` (Section) | `clamp(1.75rem, 2.8vw, 2.75rem)` (`28–44px`) | `1.625rem` (`26px`) | `1.12` | `-0.025em` | `500` |
| `Heading H3` (Card / Sub) | `1.375rem` (`22px`) | `1.25rem` (`20px`) | `1.25` | `-0.015em` | `500` |
| `Body Lead` (Editorial Intro) | `1.25rem` (`20px`) | `1.0625rem` (`17px`) | `1.5` | `-0.01em` | `400` |
| `Body Base` | `1rem` (`16px`) | `0.9375rem` (`15px`) | `1.65` | `0em` | `400` |
| `Caption / Meta` (Mono) | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `1.4` | `0.06em` (uppercase) | `400 / 500` |

**Aturan Tipografi:**
- Panjang baris paragraf (*measure*) dibatasi maksimal `60ch–68ch` agar nyaman dibaca.
- Hindari huruf tebal berlebihan (`700–800`); gunakan `400` dan `500` untuk kesan modern dan tenang.

---

## 4. Layout, Grid & Spacing System

### 4.1 Swiss 12-Column Grid
- **Max Container Width:** `1440px` (dengan opsi `full-bleed` untuk fotografi hero & galeri studi kasus).
- **Horizontal Padding (Page Margin):**
  - Desktop (`>= 1280px`): `48px` (`px-12`)
  - Tablet (`768px–1279px`): `32px` (`px-8`)
  - Mobile (`< 768px`): `20px` (`px-5`)
- **Grid Columns:**
  - Desktop: `12 kolom`, gutter `24px` (`gap-6`)
  - Tablet: `8 kolom`, gutter `20px` (`gap-5`)
  - Mobile: `4 kolom`, gutter `16px` (`gap-4`)

### 4.2 Vertical Spacing Scale (Generous Whitespace)
- **Antar Section Besar:** `120px–160px` di desktop (`py-28 lg:py-36`), `72px–96px` di mobile.
- **Antar Sub-Blok dalam Section:** `48px–72px`.
- **Internal Card / Media Gap:** `16px–24px`.
- **Border Radius:** Minimalis arsitektural — `0px` (sharp Swiss edge) untuk media/foto & hairline container, atau maksimal `2px` pada tombol/input agar tetap tajam dan editorial.

---

## 5. Motion & Interaction Guidelines (Motion for React)

- **Easing Curve Utama:** `[0.22, 1, 0.36, 1]` (*smooth architectural quint-out*).
- **Durasi Standar:**
  - Micro-interaction (hover link, underline, arrow shift): `200ms–300ms`.
  - Section & Typography Reveal (scroll-triggered, `viewport={{ once: true, amount: 0.2 }}`): `600ms–750ms`, pergeseran vertikal halus (`y: 24px → 0`, `opacity: 0 → 1`).
  - Image Reveal: Efek scale sangat halus (`1.04 → 1.0`) saat hover atau saat masuk viewport.
- **Aturan Disiplin:**
  - Tidak ada animasi bouncing, spinning, atau efek parallax agresif yang merusak keterbacaan.
  - Wajib membungkus aplikasi dengan `<MotionConfig reducedMotion="user">`.

---

## 6. Struktur Komponen (Component Architecture)

Komponen dibagi ke dalam 4 lapisan agar mudah dirawat dan digunakan ulang:

### 6.1 Primitives (`components/ui/`)
- `Container` — Pembungkus lebar maksimal (`1440px`) + padding responsif.
- `Grid` — Wrapper grid 12 kolom Swiss.
- `Divider` — Garis pemisah hairline `1px` (`horizontal` / `vertical`).
- `SectionHeader` — Pasangan micro-label indeks (`01 / SELECTED WORKS`) + judul section + deskripsi opsional.
- `Button` — Varian `primary` (solid ink), `secondary` (outline hairline), `ghost` (editorial text link + panah animasi `↗`).
- `MediaFrame` — Pembungkus `next/image` dengan kontrol rasio aspek (`16/10`, `4/5`, `4/3`, `1/1`, `21/9`), caption opsional, dan hover zoom halus.
- `Tag` — Pill/label minimalis untuk kategori proyek dan deliverables.

### 6.2 Motion Primitives (`components/motion/`)
- `Reveal` — Wrapper animasi kemunculan teks/blok saat masuk viewport.
- `MaskText` — Reveal headline baris-per-baris yang halus untuk Hero & judul halaman.
- `ParallaxMedia` — Pergerakan media sangat subtil (opsional pada desktop, nonaktif jika reduced motion).

### 6.3 Layout Shell (`components/layout/`)
- `SiteHeader` — Navigasi utama desktop + trigger menu mobile.
- `MobileMenu` — Overlay full-screen editorial untuk perangkat mobile.
- `SiteFooter` — Pre-footer CTA + footer grid 4 kolom + legal bar.

### 6.4 Feature / Section Components (`components/sections/` & `components/work/`)
- `HeroEditorial` — Komposisi hero dengan display headline, metadata studio, dan visual showcase besar.
- `ProjectCard` — Kartu proyek editorial (media besar + judul + kategori + tahun + deskripsi singkat).
- `SelectedWorksGrid` — Grid asimetris (mis. span 7 + span 5, lalu span 5 + span 7) untuk *Selected Works*.
- `PortfolioFilter` — Filter kategori interaktif untuk `/work`.
- `ServiceAccordion` / `ServiceRow` — Baris layanan dengan indeks (`01`, `02`, ...), ringkasan, dan daftar deliverables.
- `CaseStudyGallery` — Renderer blok visual modular (full-bleed, 2-kolom seimbang, 2-kolom asimetris, pull-quote).
- `InquiryForm` — Formulir inquiry proyek dengan validasi klien & server, state loading/sukses/error.
