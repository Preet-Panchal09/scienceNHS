# Supabase content setup

The site reads editorial content from Supabase and keeps image files in
`public/photos`. Supabase configuration is required; missing configuration or
failed content queries produce an explicit deployment/runtime error.

## 1. Create the project

Copy these public values from the project Connect panel into `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Public content does not need a secret or service-role key. Newsletter subscribers
are managed separately in Resend rather than stored in Supabase.

## 2. Create the tables and policies

The tracked schema is:

`supabase/migrations/202607310001_content.sql`

Then run the community Journal migration:

`supabase/migrations/202608010002_journal.sql`

Finally, apply the public-content hardening migration:

`supabase/migrations/202608090003_harden_public_content.sql`

Then apply the club-sponsor content migration:

`supabase/migrations/202608090004_add_club_sponsor_amy_ho.sql`

The migrations enable Row Level Security. Anonymous visitors can select
published events, blogs, Journal entries, and public site content, but cannot
write anything. Gallery rows are public only when they belong to the home or
about galleries, or to a published event, and only the approved public site
document keys are readable. Future schema changes should be added as new
migration files and deployed through the enabled Supabase GitHub integration.

## 3. Configure Vercel

Add these two values to the Production, Preview, and Development environments:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_JOURNAL_SUBMISSION_URL` (the public Google Form URL)

Content queries are cached for five minutes. Supabase edits therefore appear on
the public site within approximately five minutes without a deployment.

## Content ownership

Supabase is the source of truth for:

- events and their gallery metadata
- blog posts
- approved community Journal entries
- student and alumni showcases
- home and about galleries
- leadership and public statistics
- editable club information
- mission pillars and future-support areas

The repository remains the source of truth for:

- image files in `public/photos`
- TypeScript types and validation
- navigation destinations
- event category colors and other visual configuration

## Journal publishing workflow

Journal submissions arrive through the configured Google Form. Review the
student's public byline, reproducibility, safety notes, evidence, sources, and
image permissions before manually entering the approved record into
`journal_entries`. Create it with `status: "draft"`; change the status to
`"published"` only after the final editorial review. Public visitors can never
read draft rows or write to this table.
