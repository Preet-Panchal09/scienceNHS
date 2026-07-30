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

Routine content should stay in the data files rather than being copied into
components:

- `src/data/club-info.ts`: chapter details, contact information, statistics, and leadership.
- `src/data/events.ts`: published and draft event records.
- `src/data/page-content.ts`: homepage and future-support copy.
- `src/data/home-gallery.ts` and `src/data/about-gallery.ts`: editable gallery labels and captions.
- `src/data/event-galleries.ts`: generated event gallery entries.

To add photos, place them in the matching folder under `public/photos`, then run:

```bash
npm run generate:galleries
```

The gallery generators preserve manually edited labels and captions for images
that already exist.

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
