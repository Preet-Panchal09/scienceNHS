# Center Grove Science NHS Website

The public website for Center Grove High School Science National Honor Society.
It documents the chapter's purpose, leadership, events, outreach, and future
community-support plans.

## Local Development

This repository uses npm and requires Node.js 22.6 or newer. The test suite uses
Node's built-in TypeScript type stripping, so no additional test runner is needed.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content Updates

Supabase is the production source of truth for events, blogs, showcases,
galleries, leadership, statistics, and editable site copy. See
[`SUPABASE_SETUP.md`](SUPABASE_SETUP.md) for schema, seeding, permissions, and
environment setup.

The files in `src/data` are retained as migration input and an availability
fallback. They are no longer the primary production content source after
Supabase is configured.

To add photos, place them in the matching folder under `public/photos`, then run:

```bash
npm run generate:galleries
```

The gallery generators preserve manually edited labels and captions for images
that already exist. Run `npm run supabase:seed` afterward when intentionally
syncing those generated fallback records into Supabase.

Draft events use `draft: true`. Complete the event's date, name, description,
location, time, and image before removing that flag. Event page URLs are derived
from the event `id` automatically.

## Legal And Privacy Maintenance

Public site policies live under `src/app/legal`. Review
`LEGAL_REVIEW_CHECKLIST.md` before publishing new analytics, forms, event
registration, or payment features, and before accepting any donation.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

See `PROJECT_BRIEF.md` for the project's audience, content direction, privacy
constraints, and long-term goals.
