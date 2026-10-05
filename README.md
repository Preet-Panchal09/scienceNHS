# Center Grove Science NHS Website

The public website for Center Grove High School Science National Honor Society.
It documents the chapter's purpose, leadership, events, outreach, and future
community-support plans.

## Maintainer Guide

Start with [`docs/codebase-guide/README.md`](docs/codebase-guide/README.md) for
the full architecture, content workflows, external services, maintenance
recipes, deployment checks, troubleshooting, and student-maintainer handoff.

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
[`SUPABASE_SETUP.md`](SUPABASE_SETUP.md) for schema, permissions, and
environment setup.

To add a photo, place it under `public/photos`, commit and deploy the file, then
add its `/photos/...` path and display metadata to the appropriate
`gallery_items` record in Supabase. Event page URLs come from the event `id`;
blog page URLs come from the post `slug`.

To publish a scheduled event, follow the maintainer guide's
[upcoming-event recipe](docs/codebase-guide/07-maintenance-recipes.md#publish-an-upcoming-event).
The site automatically selects its upcoming presentation from the event date;
no separate template flag is needed.

To generate `gallery_items` rows for a folder of event photos, run:

```bash
npm run gallery:event
```

The interactive command lists folders under `public/photos/events`, reads image
dimensions, and inserts matching Supabase rows. See the full recipe in
[Generate event gallery items](docs/codebase-guide/07-maintenance-recipes.md#generate-event-gallery-items).
Requires `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in
`.env.local`.

Before committing new or replaced images, run `npm run assets:optimize`. The
pipeline keeps every public URL and source extension stable, caps unusually
large dimensions, recompresses JPEG/PNG files, strips embedded metadata, and
records the exact optimized hashes. `npm run assets:check` rejects new oversized
files in CI, while `npm run assets:report` includes a non-writing WebP transfer
estimate. Next.js serves supported modern formats from these source images at
runtime, so the repository does not need duplicate `.webp` files.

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

## Manual Newsletter Drafts

Resend is the newsletter source of truth. A website signup first sends a
24-hour confirmation link and does not create or reactivate a Resend Contact.
The contact joins the configured Segment only after the person submits the
confirmation page. Supabase atomically consumes that confirmation once, so
replaying the link cannot reactivate a contact after a later unsubscribe. Resend
handles Broadcast unsubscribes after confirmation.

Generate an editable Resend Broadcast draft whenever it is needed:

```bash
npm run newsletter:draft
```

The command creates a draft for the current calendar month and never sends the
Broadcast. Open the draft in Resend, replace the clearly marked monthly topic
heading and paragraph, adjust any other wording or design, send a test, and
schedule or send the finished edition. Running the command again in the same
month leaves the existing draft untouched so manual subject, sender, HTML, and
plain-text edits are preserved. To intentionally discard those edits and rebuild
the draft from current website content, use
`npm run newsletter:draft -- --force`. A broadcast that has already been
scheduled or sent is never changed, even with `--force`.

Each draft includes the nearest upcoming event, the most recently completed
event, the newest blog post published during the newsletter month, the two most
recently published spotlights, and the newest Journal entry. A section is omitted
when its source content does not exist. Spotlight recency comes from the
`showcases.published_at` date in Supabase.

Configure a Full access `RESEND_API_KEY`, `RESEND_NEWSLETTER_SEGMENT_ID`,
`NEWSLETTER_FROM`, `NEWSLETTER_CONFIRMATION_SECRET`, `NEXT_PUBLIC_SITE_URL`, and
`NEWSLETTER_DRAFT_SECRET` in the deployed environment. Newsletter signup also
requires `SUPABASE_SERVICE_ROLE_KEY` for the server-only shared rate limiter,
single-use confirmation registry, and the latest Supabase migrations. The confirmation secret
must be a random value of at least 32 bytes. Put the same `NEXT_PUBLIC_SITE_URL` and
`NEWSLETTER_DRAFT_SECRET` values in `.env.local` so the manual command can call
the protected draft endpoint. Use
`Center Grove Science NHS <newsletter@news.centergrovesciencenhs.org>` as the
sender and `https://www.centergrovesciencenhs.org` as the canonical site URL.
The `news.centergrovesciencenhs.org` sending domain must remain verified in
Resend.
