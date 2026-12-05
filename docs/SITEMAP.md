# SITEMAP.md — PT Warna Timur Kreasindo (WTK)

> **Prinsip Utama:** Arsitektur informasi yang ringkas, jelas, dan berorientasi pada keputusan klien korporasi & bisnis. Setiap halaman memiliki peran strategis tanpa menu yang membengkak.

---

## 1. Visual Sitemap (Hierarki Halaman)

```text
PT Warna Timur Kreasindo (WTK)
│
├── / (Home)
│   ├── Hero Statement & Visual Showcase
│   ├── Studio Positioning
│   ├── Selected Works (Kurasi 4–6 Proyek Unggulan)
│   ├── Services / Capabilities Overview
│   ├── Studio Approach & Client Roster [Placeholder]
│   └── Inquiry Call-to-Action
│
├── /work (Portfolio Index)
│   ├── Category Filter (All / [Placeholder Kategori Layanan])
│   ├── Editorial Project Grid / List View
│   └── /work/[slug] (Case Study Detail)
│       ├── Case Study Hero & Project Metadata
│       ├── Executive Summary / Challenge
│       ├── Creative Direction & Solution
│       ├── Modular Visual Composition Gallery
│       ├── Outcomes & Deliverables
│       ├── Project Credits
│       └── Next Project Navigation
│
├── /services (Capabilities & Process)
│   ├── Services Introduction
│   ├── Core Disciplines & Deliverables (Accordion / Editorial Rows)
│   ├── Working Process (Discovery → Strategy → Design → Delivery)
│   └── Engagement CTA
│
├── /studio (About WTK)
│   ├── Studio Overview & Philosophy
│   ├── Studio Principles / Values
│   ├── Leadership & Team [Placeholder]
│   ├── Selected Clients & Partners [Placeholder]
│   ├── Recognition / Awards [Placeholder]
│   └── Careers / Collaboration Note
│
├── /contact (Project Inquiry & Contact)
│   ├── Direct Contact Details & Office Location [Placeholder]
│   ├── Structured Project Inquiry Form
│   └── Social & Business Channels [Placeholder]
│
└── Utility & Legal Pages
    ├── /privacy (Privacy Policy)
    └── /not-found (Custom Editorial 404)
```

> **Catatan Skalabilitas (Fase Lanjutan — Opsional):**  
> Jika di masa depan WTK ingin menambahkan artikel pemikiran desain atau berita studio, struktur dapat diperluas secara natural dengan `/journal` dan `/journal/[slug]` tanpa mengubah arsitektur navigasi utama secara drastis.

---

## 2. Ringkasan Peran Setiap Halaman

| Route | Judul Halaman | Tujuan Utama | Primary CTA |
| :--- | :--- | :--- | :--- |
| `/` | Home | Kesan pertama premium, kurasi karya terbaik, ringkasan kapabilitas | `View Selected Works` / `Start a Project` |
| `/work` | Work | Eksplorasi seluruh portofolio dengan filter kategori yang cepat | Klik ke `/work/[slug]` |
| `/work/[slug]` | Case Study | Pembuktian kedalaman berpikir kreatif & kualitas eksekusi WTK | `Next Project` / `Discuss a Similar Project` |
| `/services` | Services | Menjelaskan ruang lingkup layanan & alur kerja studio | `Request a Proposal` → `/contact` |
| `/studio` | Studio | Membangun kepercayaan melalui profil, filosofi, tim, dan kredensial WTK | `Work With Us` → `/contact` |
| `/contact` | Contact | Konversi pengunjung menjadi prospek proyek melalui brief terstruktur | `Submit Inquiry` |
| `/privacy` | Privacy Policy | Kepatuhan privasi data formulir inquiry | Kembali ke `/` |

---

## 3. Struktur Navigasi

### 3.1 Primary Navigation (Desktop Header)
Desain header bersifat **ultra-clean, satu baris, tinggi tetap (`72px`–`80px`)**, dengan latar transparan/solid halus dan garis bawah hairline `1px` saat di-scroll.

- **Kiri:** Wordmark / Monogram `WTK` atau `Warna Timur Kreasindo` (klik ke `/`).
- **Tengah / Kanan:** 4 tautan inti dengan indikator halaman aktif yang halus:
  1. `Work` (`/work`)
  2. `Services` (`/services`)
  3. `Studio` (`/studio`)
  4. `Contact` (`/contact`) — dapat diberi aksen ringan berupa link dengan panah (`Start a Project ↗` atau `Contact`) agar konversi selalu mudah dijangkau.

**Alasan membatasi 4 item navigasi utama:**
- Mengikuti tradisi Swiss editorial yang memprioritaskan fokus dan kejelasan.
- Menghindari clutter di layar desktop maupun tablet.
- Memastikan pengunjung korporasi langsung menemukan apa yang mereka cari (Karya, Layanan, Profil, Kontak).

### 3.2 Mobile Navigation
- **Top Bar:** Logo/Wordmark di kiri, tombol teks `Menu` / `Close` (tanpa ikon hamburger generik berlebihan, atau ikon 2-garis minimalis presisi) di kanan.
- **Full-Screen Editorial Menu Overlay:**
  - Daftar halaman dengan tipografi skala besar (`Display / H2`) beserta nomor indeks (`01 Work`, `02 Services`, `03 Studio`, `04 Contact`).
  - Di bagian bawah overlay: email kontak langsung `[PLACEHOLDER: email bisnis]`, lokasi studio `[PLACEHOLDER: kota/negara]`, dan tautan sosial media.

### 3.3 Footer Navigation (Editorial Multi-Column)
Footer dirancang sebagai penutup editorial yang tenang dan informatif di atas grid 12 kolom:

- **Baris Atas (Pre-Footer CTA):** Headline ajakan kolaborasi + tautan langsung ke `/contact`.
- **Baris Tengah (4 Kolom di Grid 12):**
  - **Kolom 1 (Span 4):** Identitas singkat `PT Warna Timur Kreasindo` + deskripsi 1–2 kalimat `[PLACEHOLDER: tagline/deskripsi singkat studio]`.
  - **Kolom 2 (Span 2):** Navigasi utama (`Home`, `Work`, `Services`, `Studio`, `Contact`).
  - **Kolom 3 (Span 3):** Kontak & Lokasi (`[PLACEHOLDER: Email]`, `[PLACEHOLDER: Telepon]`, `[PLACEHOLDER: Alamat Studio]`).
  - **Kolom 4 (Span 3):** Kanal Sosial (`[PLACEHOLDER: Instagram]`, `[PLACEHOLDER: LinkedIn]`, `[PLACEHOLDER: Behance/Dribbble]`).
- **Baris Bawah (Legal Bar dengan hairline atas):**
  - Kiri: `© [Tahun] PT Warna Timur Kreasindo. All rights reserved.`
  - Kanan: `Privacy Policy` (`/privacy`) + tombol `Back to top ↑`.

---

## 4. User Journey Utama (Corporate Client Flow)

1. **Discovery (Landing di `/`):** Klien langsung melihat kualitas visual, tipografi tegas, dan *Selected Works* WTK dalam 5 detik pertama.
2. **Validation (`/work` → `/work/[slug]`):** Klien memfilter karya yang relevan dengan kebutuhan mereka dan membaca studi kasus mendalam untuk melihat cara berpikir strategis WTK.
3. **Capability & Trust Check (`/services` & `/studio`):** Klien memastikan WTK memiliki layanan yang sesuai, proses kerja profesional, dan tim/entitas korporasi yang kredibel.
4. **Conversion (`/contact`):** Klien mengisi formulir inquiry terstruktur atau menghubungi email bisnis langsung untuk memulai diskusi proyek.
