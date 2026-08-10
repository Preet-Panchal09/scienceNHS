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
[`SUPABASE_SETUP.md`](SUPABASE_SETUP.md) for schema, permissions, and
environment setup.

To add a photo, place it under `public/photos`, commit and deploy the file, then
add its `/photos/...` path and display metadata to the appropriate
`gallery_items` record in Supabase. Event page URLs come from the event `id`;
blog page URLs come from the post `slug`.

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

Resend is the newsletter source of truth. Website signups become Resend Contacts
inside the configured newsletter Segment, and Resend handles Broadcast
unsubscribes. Each signup immediately receives a welcome email confirming that
they are on the list; this is single opt-in and requires no link or further action.

Generate an editable Resend Broadcast draft whenever it is needed:

```bash
npm run newsletter:draft
```

The command creates a draft for the current calendar month and never sends the
Broadcast. Open the draft in Resend, replace the clearly marked monthly topic
heading and paragraph, adjust any other wording or design, send a test, and
schedule or send the finished edition. Running the command again in the same
month does not create a duplicate draft.

Each draft includes the nearest upcoming event, the most recently completed
event, the newest blog post published during the newsletter month, the two most
recently published spotlights, and the newest Journal entry. A section is omitted
when its source content does not exist. Spotlight recency comes from the
`showcases.published_at` date in Supabase.

Configure a Full access `RESEND_API_KEY`, `RESEND_NEWSLETTER_SEGMENT_ID`,
`NEWSLETTER_FROM`, `NEXT_PUBLIC_SITE_URL`, and `NEWSLETTER_DRAFT_SECRET` in the
deployed environment. Put the same `NEXT_PUBLIC_SITE_URL` and
`NEWSLETTER_DRAFT_SECRET` values in `.env.local` so the manual command can call
the protected draft endpoint. Use
`Center Grove Science NHS <newsletter@news.centergrovesciencenhs.org>` as the
sender and `https://www.centergrovesciencenhs.org` as the canonical site URL.
The `news.centergrovesciencenhs.org` sending domain must remain verified in
Resend.
