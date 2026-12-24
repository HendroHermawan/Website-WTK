alter table public.projects
  add column if not exists video_urls text[] not null default '{}';

alter table public.services
  add column if not exists images text[] not null default '{}';

alter table public.site_settings
  add column if not exists homepage jsonb;

update storage.buckets
set
  file_size_limit = 52428800,
  allowed_mime_types = array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'video/mp4',
    'video/webm',
    'video/quicktime'
  ]
where id = 'wtk-media';
