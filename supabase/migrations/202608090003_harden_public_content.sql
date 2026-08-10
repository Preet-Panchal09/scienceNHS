-- Keep future/internal documents and draft-event galleries from becoming public
-- merely because they share a general-purpose content table.

drop policy if exists "Gallery items are public" on public.gallery_items;
drop policy if exists "Published gallery items are public" on public.gallery_items;
create policy "Published gallery items are public" on public.gallery_items
for select to anon, authenticated using (
  collection_key in ('home', 'about')
  or exists (
    select 1
    from public.events
    where events.gallery_collection = gallery_items.collection_key
      and events.status = 'published'
  )
);

drop policy if exists "Site documents are public" on public.site_documents;
drop policy if exists "Approved site documents are public" on public.site_documents;
create policy "Approved site documents are public" on public.site_documents
for select to anon, authenticated using (
  key in (
    'club_info',
    'stats',
    'leadership',
    'mission_pillars',
    'future_support_areas'
  )
);

create index if not exists events_gallery_collection_status_idx
on public.events (gallery_collection, status)
where gallery_collection is not null;
