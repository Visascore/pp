-- Portfolio OS schema
-- Run this in the Supabase SQL editor (Project -> SQL Editor -> New query)

create extension if not exists "pgcrypto";

create table if not exists case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text,
  role text,
  year text,
  tags text[],
  icon text default 'folder',
  cover_image text,
  published boolean not null default false,
  order_index integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists sections (
  id uuid primary key default gen_random_uuid(),
  case_study_id uuid not null references case_studies(id) on delete cascade,
  type text not null check (type in ('text', 'image', 'gallery', 'quote', 'stats')),
  content jsonb not null default '{}'::jsonb,
  order_index integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists sections_case_study_id_idx on sections(case_study_id);

-- Row Level Security -----------------------------------------------------

alter table case_studies enable row level security;
alter table sections enable row level security;

-- Anyone (anon) can read published case studies
create policy "Public can read published case studies"
  on case_studies for select
  using (published = true);

-- Anyone (anon) can read sections that belong to a published case study
create policy "Public can read sections of published case studies"
  on sections for select
  using (
    exists (
      select 1 from case_studies
      where case_studies.id = sections.case_study_id
      and case_studies.published = true
    )
  );

-- Authenticated (admin) users can do anything
create policy "Admins can manage case studies"
  on case_studies for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins can manage sections"
  on sections for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage -----------------------------------------------------------------
-- Create a public bucket called "media" for case study images.
-- Run this after the bucket exists (Storage -> New bucket -> name: media, public: true)
-- then run the policies below.

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public can view media"
  on storage.objects for select
  using (bucket_id = 'media');

create policy "Admins can upload media"
  on storage.objects for insert
  with check (bucket_id = 'media' and auth.role() = 'authenticated');

create policy "Admins can update media"
  on storage.objects for update
  using (bucket_id = 'media' and auth.role() = 'authenticated');

create policy "Admins can delete media"
  on storage.objects for delete
  using (bucket_id = 'media' and auth.role() = 'authenticated');

-- Seed one example case study so the desktop isn't empty on first boot -----

insert into case_studies (slug, title, subtitle, role, year, tags, icon, published, order_index)
values (
  'welcome-terminal',
  'Welcome.app',
  'Read me first',
  'Product Design',
  '2026',
  array['Onboarding'],
  'info',
  true,
  0
)
on conflict (slug) do nothing;

insert into sections (case_study_id, type, content, order_index)
select id, 'text', jsonb_build_object(
  'heading', 'This is a case study window',
  'body', 'Double-click any icon on the desktop to open a case study. Sign in at /admin to replace this with your own work, add images, and build out real sections.'
), 0
from case_studies where slug = 'welcome-terminal'
on conflict do nothing;
