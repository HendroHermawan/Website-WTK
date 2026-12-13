-- ============================================================================
-- PT Warna Timur Kreasindo (WTK) — CMS Initial Schema & Row Level Security
-- File: supabase/migrations/001_wtk_cms.sql
-- ============================================================================

-- 1. Extensions
create extension if not exists pgcrypto;

-- 2. Admin Whitelist Table
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'editor' check (role in ('super_admin', 'editor')),
  created_at timestamptz not null default now()
);

-- Helper function: verify current authenticated user is a registered WTK admin
create or replace function public.is_wtk_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- Helper trigger: auto-update updated_at timestamp
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 3. Projects (Portfolio & Case Studies)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  index_code text not null default '01',
  sort_order integer not null default 0,
  title text not null,
  client_name text not null,
  sector text not null default '',
  category text not null check (
    category in (
      'Branding & Identity',
      'Corporate Communication',
      'Photography',
      'Videography',
      'Editorial & Publication',
      'Digital Campaign'
    )
  ),
  year text not null,
  summary text not null,
  overview text not null default '',
  background_challenge jsonb not null default '[]'::jsonb,
  creative_strategy jsonb not null default '{"headline":"","points":[]}'::jsonb,
  visual_exploration jsonb not null default '{"summary":"","pillars":[],"images":[]}'::jsonb,
  final_outcome jsonb not null default '{"summary":"","highlights":[]}'::jsonb,
  deliverables text[] not null default '{}',
  cover_image_url text not null default '',
  cover_alt text not null default '',
  aspect text not null default '16/10' check (aspect in ('16/10', '4/5')),
  gallery jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  is_demo boolean not null default false,
  seo_title text,
  seo_description text,
  seo_og_image text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

-- 4. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  index_code text not null default '01',
  sort_order integer not null default 0,
  title text not null,
  summary text not null,
  deliverables text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_services_updated_at
before update on public.services
for each row execute function public.set_updated_at();

-- 5. Journal Articles
create table if not exists public.journal_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  index_code text not null default '01',
  category text not null,
  published_label text not null default '',
  read_time text not null default '4 min read',
  title text not null,
  excerpt text not null,
  body jsonb not null default '[]'::jsonb,
  cover_image_url text not null default '',
  cover_alt text not null default '',
  seo_title text,
  seo_description text,
  seo_og_image text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_journal_articles_updated_at
before update on public.journal_articles
for each row execute function public.set_updated_at();

-- 6. Site Settings (Singleton: Contact Info + Global SEO)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  legal_name text not null default 'PT Warna Timur Kreasindo',
  short_name text not null default 'WTK',
  tagline text not null default 'Creative Design Studio',
  email text not null default 'hello@[placeholder-wtk-domain].com',
  phone text not null default '+62 [Placeholder Phone]',
  address text not null default '[Placeholder Studio Address], Indonesia',
  operating_hours text not null default 'Mon — Fri, 09:00 — 18:00 WIB',
  socials jsonb not null default '[{"label":"Instagram","href":"#contact"},{"label":"LinkedIn","href":"#contact"},{"label":"Behance","href":"#contact"}]'::jsonb,
  seo_site_title text not null default 'PT Warna Timur Kreasindo (WTK) — Creative Design Studio',
  seo_title_template text not null default '%s — PT Warna Timur Kreasindo (WTK)',
  seo_default_description text not null default 'PT Warna Timur Kreasindo (WTK) is a creative design studio transforming ideas into compelling visual experiences, brands, and communication.',
  seo_default_og_image text not null default '/images/hero-studio.jpg',
  canonical_url text not null default 'https://[placeholder-wtk-domain].com',
  updated_at timestamptz not null default now()
);

create trigger trg_site_settings_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

-- 7. Media Assets Index
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  storage_path text not null unique,
  public_url text not null,
  alt_text text not null default '',
  mime_type text not null default 'image/jpeg',
  size_bytes bigint not null default 0,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 8. Project Inquiries (Lead Capture)
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company text not null default '',
  services text[] not null default '{}',
  project_brief text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

alter table public.admin_users enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.journal_articles enable row level security;
alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;
alter table public.inquiries enable row level security;

-- admin_users: admins can read own record; super_admin can manage
create policy "Admins can view own admin record"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid() or public.is_wtk_admin());

-- projects: public reads published only; admins have full CRUD
create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (status = 'published');

create policy "Admins can manage all projects"
  on public.projects for all
  to authenticated
  using (public.is_wtk_admin())
  with check (public.is_wtk_admin());

-- services: public reads published only; admins have full CRUD
create policy "Public can read published services"
  on public.services for select
  to anon, authenticated
  using (status = 'published');

create policy "Admins can manage all services"
  on public.services for all
  to authenticated
  using (public.is_wtk_admin())
  with check (public.is_wtk_admin());

-- journal_articles: public reads published only; admins have full CRUD
create policy "Public can read published journal articles"
  on public.journal_articles for select
  to anon, authenticated
  using (status = 'published');

create policy "Admins can manage all journal articles"
  on public.journal_articles for all
  to authenticated
  using (public.is_wtk_admin())
  with check (public.is_wtk_admin());

-- site_settings: public read; admins update/insert
create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

create policy "Admins can manage site settings"
  on public.site_settings for all
  to authenticated
  using (public.is_wtk_admin())
  with check (public.is_wtk_admin());

-- media_assets: public read; admins manage
create policy "Public can read media assets"
  on public.media_assets for select
  to anon, authenticated
  using (true);

create policy "Admins can manage media assets"
  on public.media_assets for all
  to authenticated
  using (public.is_wtk_admin())
  with check (public.is_wtk_admin());

-- inquiries: public can insert (validated via API); only admins can read/update/delete
create policy "Public can submit inquiries"
  on public.inquiries for insert
  to anon, authenticated
  with check (true);

create policy "Admins can manage inquiries"
  on public.inquiries for all
  to authenticated
  using (public.is_wtk_admin())
  with check (public.is_wtk_admin());

-- ============================================================================
-- SUPABASE STORAGE BUCKET & POLICIES
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'wtk-media',
  'wtk-media',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

create policy "Public can view wtk-media files"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'wtk-media');

create policy "Admins can upload wtk-media files"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'wtk-media' and public.is_wtk_admin());

create policy "Admins can update wtk-media files"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'wtk-media' and public.is_wtk_admin())
  with check (bucket_id = 'wtk-media' and public.is_wtk_admin());

create policy "Admins can delete wtk-media files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'wtk-media' and public.is_wtk_admin());
