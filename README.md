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

## Donation Staging

The support page includes a browser-only gift planner and reserved success and
cancel routes. Checkout is intentionally disabled: there is no payment endpoint,
no Stripe dependency, and no donation data is submitted or stored.

Before connecting Stripe, complete the donation section in
`LEGAL_REVIEW_CHECKLIST.md`, then configure `DONATION_RECIPIENT_NAME`,
`STRIPE_SECRET_KEY`, and `STRIPE_WEBHOOK_SECRET` privately in the deployment
environment. Set `DONATIONS_ENABLED=true` only after the server-side checkout,
signed webhook handling, policies, and end-to-end tests are complete.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

See `PROJECT_BRIEF.md` for the project's audience, content direction, privacy
constraints, and long-term goals.

## Monthly Newsletter

The newsletter is sent at 14:00 UTC (morning Eastern time) on the first day of
each month and summarizes the previous calendar month. Blog posts and events are selected by
their dates. Add a `newsletterMonths` array such as `["2026-08"]` to a showcase's
Supabase JSON to select it for an edition; if none are selected, the first two
showcases are used.

Before deploying, run the newsletter migration and configure
`SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `NEWSLETTER_FROM`, and
`CRON_SECRET`. Verify the sending domain in Resend. Subscriber data is never
available through the public Supabase key.
