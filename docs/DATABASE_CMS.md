# DATABASE_CMS.md — Dokumentasi Database, Keamanan & Backup CMS WTK

Dokumen ini menjelaskan cara menghubungkan, mengamankan, dan mem-backup database **Supabase** untuk sistem Content Management System (CMS) website **PT Warna Timur Kreasindo (WTK)**.

---

## 1. Langkah Setup Supabase (5 Menit)

1. **Buat Proyek Supabase** di [supabase.com](https://supabase.com).
2. **Jalankan Skema & RLS Migration:**
   - Buka **SQL Editor** di Supabase Dashboard.
   - Salin dan jalankan seluruh isi `supabase/migrations/001_wtk_cms.sql`.
   - *(Opsional)* Jalankan `supabase/seed.sql` untuk mengisi `site_settings` dan 6 layanan default.
3. **Buat Akun Admin Pertama:**
   - Buka **Authentication → Users → Add User** (Email + Password).
   - Salin `User UID` yang baru dibuat, lalu jalankan di **SQL Editor**:
     ```sql
     insert into public.admin_users (user_id, email, role)
     values ('PASTE-USER-UUID-DISINI', 'admin@domain-wtk.com', 'super_admin');
     ```
4. **Konfigurasi Environment Variables:**
   - Salin `.env.example` menjadi `.env.local` (untuk lokal) dan tambahkan juga ke **Vercel Project Settings → Environment Variables** (untuk produksi):
     ```env
     NEXT_PUBLIC_SITE_URL=https://domain-wtk-anda.com
     NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
     ```
   - **Penting:** Jangan pernah menaruh `SUPABASE_SERVICE_ROLE_KEY` pada variabel berawalan `NEXT_PUBLIC_`.
5. **Restart Server:** Jalankan ulang `npm run dev` atau redeploy di Vercel. Login ke `/admin/login`.

---

## 2. Mode Fallback DEMO (Tanpa Backend)

- Jika `NEXT_PUBLIC_SUPABASE_URL` atau `NEXT_PUBLIC_SUPABASE_ANON_KEY` belum diisi:
  - Website publik (`/`, `/work`, `/work/[slug]`) tetap berjalan normal menggunakan data DEMO (`data/projects.ts` & `data/homepage.ts`).
  - Dashboard `/admin` dapat dibuka dalam **Demo Preview Mode** untuk meninjau seluruh fitur CMS secara visual tanpa memerlukan koneksi database.
- Begitu kredensial Supabase diisi, `/admin` secara otomatis mengaktifkan **autentikasi ketat Supabase Auth + verifikasi `admin_users`**.

---

## 3. Ringkasan Tabel & Row Level Security (RLS)

| Tabel | Akses Publik (`anon`) | Akses Admin (`is_wtk_admin()`) |
| :--- | :--- | :--- |
| `admin_users` | Ditolak | `SELECT` record sendiri / admin |
| `projects` | `SELECT` hanya `status = 'published'` | Full CRUD (`draft` & `published`) |
| `services` | `SELECT` hanya `status = 'published'` | Full CRUD (`draft` & `published`) |
| `journal_articles` | `SELECT` hanya `status = 'published'` | Full CRUD (`draft` & `published`) |
| `site_settings` | `SELECT` | `SELECT`, `INSERT`, `UPDATE` |
| `media_assets` | `SELECT` | Full CRUD + Storage `wtk-media` |
| `inquiries` | `INSERT` saja (via API tervalidasi Zod) | `SELECT`, `UPDATE`, `DELETE` |

---

## 4. Prosedur Backup & Restore

### 4.1 Backup Cepat dari Dashboard Admin (JSON Snapshot)
- Login ke `/admin` → klik tombol **Export JSON Backup** di Overview.
- Endpoint `GET /api/admin/backup` (terproteksi admin) mengunduh file `wtk-cms-backup-YYYY-MM-DD.json` berisi seluruh `projects`, `services`, `journal_articles`, `site_settings`, dan `media_assets`.

### 4.2 Backup Penuh PostgreSQL (`pg_dump`)
Untuk backup level database lengkap (termasuk schema, RLS, dan data), gunakan connection string PostgreSQL dari **Supabase Settings → Database**:

```bash
pg_dump "postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres" \
  --schema=public --no-owner --no-privileges \
  -f wtk_public_backup_$(date +%Y%m%d).sql
```

### 4.3 Restore Database
```bash
psql "postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres" \
  -f wtk_public_backup_YYYYMMDD.sql
```

### 4.4 Backup Otomatis di Supabase
- Pada paket Supabase Pro, aktifkan **Daily Backups / Point-in-Time Recovery (PITR)** di **Database → Backups**.
- Pada paket Free, jadwalkan ekspor rutin melalui **Export JSON Backup** di `/admin` setiap kali ada pembaruan konten besar.
