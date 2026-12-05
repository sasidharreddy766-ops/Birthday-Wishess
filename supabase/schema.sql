-- Birthday Surprise Database Schema for Supabase (PostgreSQL)
-- Run this in the Supabase SQL Editor before deploying with Supabase.

create table if not exists public.birthdays (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  -- Step 1: Starting theme chosen by admin
  theme_id text not null default 'sky-blue',
  -- Step 2: Birthday person details
  name text not null,
  nickname text default '',
  dob text not null,
  age_turning integer not null check (age_turning >= 0 and age_turning <= 150),
  relationship text not null,
  sender_name text not null,
  -- Step 3: Photos + romantic pickup lines (max 12)
  photos jsonb not null default '[]'::jsonb,
  -- Step 4 & 5: Song 1 (reading/background) and Song 2 (final lotus romantic song)
  song1 jsonb not null default '{"mode":"audio","title":"Sunflower Lullaby","artist":"SkyBloom Music Box","url":"/api/demo-audio"}'::jsonb,
  song2 jsonb not null default '{"mode":"audio","title":"Lotus Moonlight","artist":"SkyBloom Music Box","url":"/api/demo-audio?variant=lotus"}'::jsonb,
  -- Step 6 & 7: Personal letter + Message 2 (and optional images) for collage
  letter_content text not null default '',
  message2 text not null default '',
  message2_images jsonb not null default '[]'::jsonb,
  -- Step 8: Cake flavours (2 options)
  cake_flavours jsonb not null default '["Chocolate", "Mango"]'::jsonb,
  -- Step 9: Closing wish & from name
  closing_wish text not null default 'Happy Birthday, my love',
  closing_from text not null default '',
  -- Step 10: 4-digit PIN bcrypt hash only, never plain text
  pin_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_birthdays_slug on public.birthdays (slug);

alter table public.birthdays enable row level security;

insert into storage.buckets (id, name, public)
values ('birthday-photos', 'birthday-photos', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('birthday-audio', 'birthday-audio', true)
on conflict (id) do nothing;

create policy "Public read birthday media"
  on storage.objects for select
  using (bucket_id in ('birthday-photos', 'birthday-audio'));
