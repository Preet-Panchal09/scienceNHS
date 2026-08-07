create table if not exists public.journal_entries (
  slug text primary key,
  status text not null check (status in ('published', 'draft')),
  category text not null check (
    category in (
      'Mini Investigations',
      'Science Explained',
      'Visual Sciences',
      'Opinions & Reflections'
    )
  ),
  published_at date not null,
  featured boolean not null default false,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);

drop trigger if exists journal_entries_set_updated_at on public.journal_entries;
create trigger journal_entries_set_updated_at before update on public.journal_entries
for each row execute function public.set_content_updated_at();

alter table public.journal_entries enable row level security;
revoke all on public.journal_entries from anon, authenticated;
grant select on public.journal_entries to anon, authenticated;
grant all on public.journal_entries to service_role;

drop policy if exists "Published journal entries are public" on public.journal_entries;
create policy "Published journal entries are public" on public.journal_entries
for select to anon, authenticated using (status = 'published');

create index if not exists journal_entries_status_date_idx
on public.journal_entries (status, published_at desc);

create index if not exists journal_entries_category_idx
on public.journal_entries (category, published_at desc);
