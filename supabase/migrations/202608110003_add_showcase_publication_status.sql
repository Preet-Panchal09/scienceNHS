-- Give spotlights the same draft-first publication workflow used by events,
-- blog posts, and Journal entries.

alter table public.showcases
  add column if not exists status text;

-- Rows created before this migration were intentionally public under the old
-- policy, so preserve that publication state during the backfill.
update public.showcases
set status = 'published'
where status is null;

alter table public.showcases
  alter column status set default 'draft',
  alter column status set not null;

alter table public.showcases
  drop constraint if exists showcases_status_check;

alter table public.showcases
  add constraint showcases_status_check
  check (status in ('published', 'draft'));

drop policy if exists "Showcases are public" on public.showcases;
drop policy if exists "Published showcases are public" on public.showcases;
create policy "Published showcases are public" on public.showcases
for select to anon, authenticated using (status = 'published');

create index if not exists showcases_published_sort_idx
on public.showcases (sort_order)
where status = 'published';

comment on column public.showcases.status is
  'Editorial state. New spotlights remain private until explicitly published.';
