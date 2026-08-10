-- Store the public journal-card and lightbox content in explicit columns.
-- `slug` and `status` remain operational fields for routing and publishing.

alter table public.journal_entries
  add column if not exists title text,
  add column if not exists cover_image_href text,
  add column if not exists short_summary text,
  add column if not exists long_summary text,
  add column if not exists pdf_href text;

-- Preserve any values that already exist in the legacy JSON document. Legacy
-- rows without the new PDF and summary fields stay readable in Supabase but
-- are excluded by application validation until an editor completes them. The
-- guard also makes this migration safe when the later cleanup migration has
-- already removed the legacy column in a partially migrated database.
do $migration$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'journal_entries'
      and column_name = 'data'
  ) then
    execute $backfill$
      update public.journal_entries
      set
        title = coalesce(title, data ->> 'title'),
        cover_image_href = coalesce(
          cover_image_href,
          data ->> 'coverImageHref',
          data ->> 'coverImage'
        ),
        short_summary = coalesce(
          short_summary,
          data ->> 'shortSummary',
          data ->> 'excerpt'
        ),
        long_summary = coalesce(long_summary, data ->> 'longSummary'),
        pdf_href = coalesce(pdf_href, data ->> 'pdfHref')
      where data is not null
    $backfill$;

    -- New records no longer need the legacy JSON payload. The column is
    -- retained here so this migration does not destroy older editorial data.
    execute 'alter table public.journal_entries alter column data drop not null';
  end if;
end;
$migration$;

alter table public.journal_entries
  drop constraint if exists journal_entries_published_content_check;

alter table public.journal_entries
  add constraint journal_entries_published_content_check check (
    status = 'draft'
    or (
      nullif(btrim(title), '') is not null
      and nullif(btrim(cover_image_href), '') is not null
      and nullif(btrim(short_summary), '') is not null
      and nullif(btrim(long_summary), '') is not null
      and nullif(btrim(pdf_href), '') is not null
      and title !~ '[<>:"/\\|?*]'
      and title !~ '[. ]$'
      and cover_image_href like '/journals/%/main.%'
      and pdf_href like '/journals/%/info.pdf'
    )
  ) not valid;

comment on column public.journal_entries.title is
  'Public journal title. The matching asset folder uses this exact title.';
comment on column public.journal_entries.published_at is
  'Public date published.';
comment on column public.journal_entries.cover_image_href is
  'Local href: /journals/<URL-encoded exact title>/main.<image extension>.';
comment on column public.journal_entries.short_summary is
  'One or two sentences shown on the journal card.';
comment on column public.journal_entries.long_summary is
  'Four or five sentences shown in the journal lightbox.';
comment on column public.journal_entries.pdf_href is
  'Local href: /journals/<URL-encoded exact title>/info.pdf.';
comment on column public.journal_entries.category is
  'Mini Investigations, Science Explained, Visual Sciences, or Opinions & Reflections.';
