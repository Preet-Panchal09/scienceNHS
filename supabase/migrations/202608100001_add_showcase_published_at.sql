-- Give every spotlight a public publication date so newsletters can reliably
-- select the two most recently published profiles.

alter table public.showcases
  add column if not exists published_at date;

-- Preserve existing spotlight rows. Their last editorial update is the safest
-- available approximation until an editor replaces it with the true date.
update public.showcases
set published_at = updated_at::date
where published_at is null;

alter table public.showcases
  alter column published_at set not null;

create index if not exists showcases_published_at_idx
on public.showcases (published_at desc);

comment on column public.showcases.published_at is
  'Public date this student or alumni spotlight was published.';
