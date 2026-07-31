create table if not exists public.events (
  id text primary key,
  status text not null check (status in ('published', 'draft')),
  category text not null,
  event_date date,
  featured boolean not null default false,
  gallery_collection text,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  slug text primary key,
  status text not null check (status in ('published', 'draft')),
  published_at date not null,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);

create table if not exists public.showcases (
  id text primary key,
  sort_order integer not null default 0,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  collection_key text not null,
  sort_order integer not null,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (collection_key, sort_order)
);

create table if not exists public.site_documents (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function public.set_content_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists events_set_updated_at on public.events;
create trigger events_set_updated_at before update on public.events
for each row execute function public.set_content_updated_at();
drop trigger if exists blog_posts_set_updated_at on public.blog_posts;
create trigger blog_posts_set_updated_at before update on public.blog_posts
for each row execute function public.set_content_updated_at();
drop trigger if exists showcases_set_updated_at on public.showcases;
create trigger showcases_set_updated_at before update on public.showcases
for each row execute function public.set_content_updated_at();
drop trigger if exists gallery_items_set_updated_at on public.gallery_items;
create trigger gallery_items_set_updated_at before update on public.gallery_items
for each row execute function public.set_content_updated_at();
drop trigger if exists site_documents_set_updated_at on public.site_documents;
create trigger site_documents_set_updated_at before update on public.site_documents
for each row execute function public.set_content_updated_at();

alter table public.events enable row level security;
alter table public.blog_posts enable row level security;
alter table public.showcases enable row level security;
alter table public.gallery_items enable row level security;
alter table public.site_documents enable row level security;

revoke all on public.events from anon, authenticated;
revoke all on public.blog_posts from anon, authenticated;
revoke all on public.showcases from anon, authenticated;
revoke all on public.gallery_items from anon, authenticated;
revoke all on public.site_documents from anon, authenticated;
grant select on public.events, public.blog_posts, public.showcases,
  public.gallery_items, public.site_documents to anon, authenticated;
grant all on public.events, public.blog_posts, public.showcases,
  public.gallery_items, public.site_documents to service_role;

drop policy if exists "Published events are public" on public.events;
create policy "Published events are public" on public.events
for select to anon, authenticated using (status = 'published');
drop policy if exists "Published blogs are public" on public.blog_posts;
create policy "Published blogs are public" on public.blog_posts
for select to anon, authenticated using (status = 'published');
drop policy if exists "Showcases are public" on public.showcases;
create policy "Showcases are public" on public.showcases
for select to anon, authenticated using (true);
drop policy if exists "Gallery items are public" on public.gallery_items;
create policy "Gallery items are public" on public.gallery_items
for select to anon, authenticated using (true);
drop policy if exists "Site documents are public" on public.site_documents;
create policy "Site documents are public" on public.site_documents
for select to anon, authenticated using (true);

create index if not exists events_status_date_idx
on public.events (status, event_date);
create index if not exists blog_posts_status_published_idx
on public.blog_posts (status, published_at desc);
create index if not exists gallery_items_collection_idx
on public.gallery_items (collection_key, sort_order);
