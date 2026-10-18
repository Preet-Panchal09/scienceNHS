-- Remove fields from JSON `data` that already exist as dedicated columns.
-- Columns remain the source of truth; JSON keeps only display/content fields.

-- ---------------------------------------------------------------------------
-- events: backfill event_date from data.date when the column is missing
-- ---------------------------------------------------------------------------
update public.events
set event_date = make_date(
  (data -> 'date' ->> 'year')::integer,
  case lower(btrim(data -> 'date' ->> 'month'))
    when 'jan' then 1 when 'january' then 1
    when 'feb' then 2 when 'february' then 2
    when 'mar' then 3 when 'march' then 3
    when 'apr' then 4 when 'april' then 4
    when 'may' then 5
    when 'jun' then 6 when 'june' then 6
    when 'jul' then 7 when 'july' then 7
    when 'aug' then 8 when 'august' then 8
    when 'sep' then 9 when 'sept' then 9 when 'september' then 9
    when 'oct' then 10 when 'october' then 10
    when 'nov' then 11 when 'november' then 11
    when 'dec' then 12 when 'december' then 12
    else null
  end,
  (data -> 'date' ->> 'day')::integer
)
where event_date is null
  and jsonb_typeof(data -> 'date') = 'object'
  and (data -> 'date' ->> 'year') ~ '^\d{4}$'
  and (data -> 'date' ->> 'day') ~ '^\d{1,2}$'
  and lower(btrim(data -> 'date' ->> 'month')) in (
    'jan', 'january', 'feb', 'february', 'mar', 'march', 'apr', 'april',
    'may', 'jun', 'june', 'jul', 'july', 'aug', 'august',
    'sep', 'sept', 'september', 'oct', 'october', 'nov', 'november',
    'dec', 'december'
  );

-- Strip operational duplicates from events.data
update public.events
set data = data
  - 'id'
  - 'status'
  - 'category'
  - 'featured'
  - 'date'
  - 'event_date'
  - 'gallery_collection'
  - 'galleryCollection'
where data ?| array[
  'id',
  'status',
  'category',
  'featured',
  'date',
  'event_date',
  'gallery_collection',
  'galleryCollection'
];

-- Strip operational duplicates from blog_posts.data
update public.blog_posts
set data = data
  - 'id'
  - 'slug'
  - 'status'
  - 'published_at'
  - 'publishedAt'
where data ?| array[
  'id',
  'slug',
  'status',
  'published_at',
  'publishedAt'
];

-- Strip operational duplicates from showcases.data
update public.showcases
set data = data
  - 'id'
  - 'status'
  - 'published_at'
  - 'publishedAt'
  - 'sort_order'
  - 'sortOrder'
where data ?| array[
  'id',
  'status',
  'published_at',
  'publishedAt',
  'sort_order',
  'sortOrder'
];

-- Strip operational duplicates from gallery_items.data
update public.gallery_items
set data = data
  - 'collection_key'
  - 'collectionKey'
  - 'sort_order'
  - 'sortOrder'
where data ?| array[
  'collection_key',
  'collectionKey',
  'sort_order',
  'sortOrder'
];

-- Prevent reintroducing column duplicates into JSON payloads.
alter table public.events
  drop constraint if exists events_data_no_column_duplicates;
alter table public.events
  add constraint events_data_no_column_duplicates check (
    not (data ?| array[
      'id',
      'status',
      'category',
      'featured',
      'date',
      'event_date',
      'gallery_collection',
      'galleryCollection'
    ])
  );

alter table public.blog_posts
  drop constraint if exists blog_posts_data_no_column_duplicates;
alter table public.blog_posts
  add constraint blog_posts_data_no_column_duplicates check (
    not (data ?| array[
      'id',
      'slug',
      'status',
      'published_at',
      'publishedAt'
    ])
  );

alter table public.showcases
  drop constraint if exists showcases_data_no_column_duplicates;
alter table public.showcases
  add constraint showcases_data_no_column_duplicates check (
    not (data ?| array[
      'id',
      'status',
      'published_at',
      'publishedAt',
      'sort_order',
      'sortOrder'
    ])
  );

alter table public.gallery_items
  drop constraint if exists gallery_items_data_no_column_duplicates;
alter table public.gallery_items
  add constraint gallery_items_data_no_column_duplicates check (
    not (data ?| array[
      'collection_key',
      'collectionKey',
      'sort_order',
      'sortOrder'
    ])
  );

comment on constraint events_data_no_column_duplicates on public.events is
  'Event id, status, category, featured, date, and gallery key live in columns only.';
comment on constraint blog_posts_data_no_column_duplicates on public.blog_posts is
  'Blog slug, status, and published_at live in columns only.';
comment on constraint showcases_data_no_column_duplicates on public.showcases is
  'Showcase id, status, published_at, and sort_order live in columns only.';
comment on constraint gallery_items_data_no_column_duplicates on public.gallery_items is
  'Gallery collection_key and sort_order live in columns only.';
