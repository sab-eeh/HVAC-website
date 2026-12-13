-- Blog articles imported from the Soro RSS feed.
-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  guid text not null unique,          -- unique id of the article in the feed
  slug text not null unique,          -- URL: /blog/<slug>
  title text not null,
  excerpt text,                       -- used as the meta description
  content_html text not null,         -- cleaned article HTML
  image_url text,                     -- featured image
  source_url text,                    -- article link as given in the feed
  published_at timestamptz not null default now(),
  hidden boolean not null default false, -- set to true to take an article off the site
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_published_at_idx
  on public.blog_posts (published_at desc)
  where hidden = false;

-- One row per import run, so we can see when the feed was last checked.
create table if not exists public.blog_sync_runs (
  id bigint generated always as identity primary key,
  ran_at timestamptz not null default now(),
  trigger text not null,              -- 'cron', 'manual' or 'auto'
  ok boolean not null,
  items_in_feed integer not null default 0,
  inserted integer not null default 0,
  updated integer not null default 0,
  error text
);

alter table public.blog_posts enable row level security;
alter table public.blog_sync_runs enable row level security;

-- No public policies are created. The website reads and writes these tables
-- only from the server with the service-role key, which bypasses RLS.
