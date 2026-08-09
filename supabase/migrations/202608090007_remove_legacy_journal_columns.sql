-- The explicit journal columns introduced in 202608090006 are now the only
-- journal content source. Remove the superseded JSON payload and featured flag.

alter table public.journal_entries
  drop column if exists data,
  drop column if exists featured;
