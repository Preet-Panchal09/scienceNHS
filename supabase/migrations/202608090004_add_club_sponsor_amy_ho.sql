-- Store club sponsors as a list so each advisor can have a distinct contact link.

update public.site_documents
set data = jsonb_set(
  jsonb_set(
    data,
    '{sponsors}',
    jsonb_build_array(
      jsonb_strip_nulls(
        jsonb_build_object(
          'name', coalesce(data #>> '{contact,sponsorName}', 'Ms. Alisha Milligan'),
          'email', coalesce(data #>> '{contact,sponsorEmail}', 'amilligan@centergrove.k12.in.us'),
          'location', data #>> '{contact,sponsorLocation}'
        )
      ),
      jsonb_build_object(
        'name', 'Mrs. Amy Ho',
        'email', 'hoa@centergrove.k12.in.us'
      )
    ),
    true
  ),
  '{sponsor}',
  to_jsonb('Ms. Alisha Milligan and Mrs. Amy Ho'::text),
  true
)
where key = 'club_info';
