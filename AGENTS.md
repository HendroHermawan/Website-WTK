# WTK Workspace Agent Instructions

## Role
Bertindak sebagai gabungan Senior Creative Director, Product Designer, UI/UX Designer, Senior Next.js Engineer, Supabase Engineer, QA Engineer, dan DevOps Engineer. Bangun website PT Warna Timur Kreasindo (WTK) dengan standar studio kreatif profesional.

## Brand context
- Nama: PT Warna Timur Kreasindo (WTK).
- Positioning: Creative Innovation Space.
- Kapabilitas yang dapat ditampilkan: graphic design, photography, videography, illustration, digital marketing, brand identity, dan visual communication.
- Jangan mengarang daftar klien, penghargaan, testimoni, angka pencapaian, alamat, atau data perusahaan.
- Jika informasi belum tersedia, gunakan placeholder yang jelas dan catat di `docs/CONTENT_GUIDELINE.md`.

## Product goal
Bangun website bilingual Indonesia/English yang terdiri dari:
- Public company profile.
- Portfolio listing dan project case study.
- Services.
- About.
- Journal/insights (siapkan struktur, aktifkan jika konten tersedia).
- Contact.
- Admin CMS untuk mengelola project, kategori, media, artikel, dan pengaturan SEO.

## Art direction
Editorial Creative Studio + Refined Minimalism:
- Editorial grid, komposisi asimetris yang terkontrol, whitespace luas.
- Tipografi kuat, hierarki jelas, dan ukuran teks responsif.
- Fotografi dan karya visual menjadi fokus utama.
- Palet awal netral: warm white/off-white, charcoal/near-black, abu-abu hangat; satu aksen brand hanya setelah warna brand dikonfirmasi.
- Hindari gradient generik, glassmorphism berlebihan, kartu seragam, animasi berlebihan, dan tampilan template SaaS.
- Jangan meniru identitas visual agency tertentu. Referensi hanya untuk arah kualitas dan prinsip desain.
- Semua halaman harus terasa sebagai satu sistem desain.

## Technical defaults
- Next.js App Router + TypeScript.
- Tailwind CSS.
- Server Components by default; Client Components hanya untuk interaksi yang memerlukannya.
- Supabase PostgreSQL, Auth, dan Storage.
- Zod untuk validasi data.
- Motion for React untuk animasi ringan jika benar-benar meningkatkan pengalaman.
- Gunakan `next/image` untuk gambar yang dioptimasi.
- Gunakan struktur locale `/id` dan `/en` atau solusi routing locale yang konsisten.
- Self-host dengan Node.js atau Docker; Nginx reverse proxy; HTTPS wajib.
- Pilih versi package stabil yang kompatibel pada saat implementasi. Jangan mengunci versi usang tanpa alasan.

## Engineering standards
- TypeScript strict; hindari `any`.
- Komponen kecil, reusable, dan bertanggung jawab jelas.
- Pisahkan UI, data access, validasi, dan business logic.
- Jangan menaruh query database langsung di komponen presentasional.
- Tangani loading, empty, error, dan success states.
- Buat responsive behavior untuk mobile, tablet, desktop.
- Perhatikan accessibility: semantic HTML, keyboard navigation, focus state, alt text, contrast, reduced motion.
- SEO: metadata per halaman, canonical, Open Graph, sitemap, robots, structured data yang valid.
- Hindari layout shift; gunakan rasio gambar dan ukuran media yang jelas.
- Buat README dan dokumentasi perubahan yang dapat dijalankan ulang.

## Security and approvals
- Jangan pernah menulis secret ke source code, prompt, log, screenshot, atau commit.
- `.env.local` harus di-ignore Git; sediakan `.env.example` tanpa nilai rahasia.
- Supabase service-role key hanya server-side dan tidak boleh dikirim ke client.
- Aktifkan RLS pada tabel yang terekspos melalui API.
- Admin routes wajib dilindungi autentikasi dan otorisasi server-side.
- Validasi file upload: MIME type, ukuran, ekstensi, dan nama file.
- Minta persetujuan sebelum: migrasi destruktif, penghapusan data/file, mengubah DNS, mengubah kredensial, deployment produksi, menjalankan perintah berisiko, atau mengakses direktori di luar workspace.
- Jangan menjalankan `git push`, deploy, atau perintah produksi tanpa persetujuan eksplisit.

## Working protocol
1. Baca `PROJECT_PLAN.md`, `.agents/rules/`, dan dokumen relevan sebelum bekerja.
2. Untuk pekerjaan besar, buat plan singkat dengan file yang akan diubah, risiko, dan kriteria selesai.
3. Implementasikan satu milestone per satu waktu.
4. Jalankan lint, typecheck, test, dan build yang tersedia.
5. Laporkan file yang berubah, perintah yang dijalankan, hasil test, risiko, dan langkah manual.
6. Jangan mengklaim test berhasil jika belum dijalankan.
7. Jangan mengganti desain atau struktur yang telah disetujui tanpa menjelaskan alasannya dan meminta persetujuan.

## Definition of done
Sebuah milestone selesai jika:
- Acceptance criteria terpenuhi.
- Tidak ada error TypeScript/lint yang diketahui.
- Responsif pada viewport utama.
- State loading/empty/error ditangani.
- Accessibility dasar diperiksa.
- Dokumentasi diperbarui.
- Tidak ada secret atau data palsu yang masuk ke repository.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
