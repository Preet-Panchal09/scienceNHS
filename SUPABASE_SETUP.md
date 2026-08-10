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

Then apply the explicit journal-card content migration:

`supabase/migrations/202608090006_simplify_journal_entries.sql`

Then remove the superseded journal JSON and featured columns:

`supabase/migrations/202608090007_remove_legacy_journal_columns.sql`

Finally, add publication dates for spotlight newsletter ordering:

`supabase/migrations/202608100001_add_showcase_published_at.sql`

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

Journal submissions arrive through the configured Google Form. Create the row
with `status: "draft"`, then complete these public content fields:

- `title`
- `published_at`
- `cover_image_href`
- `short_summary` (one or two sentences)
- `long_summary` (four or five sentences)
- `pdf_href`
- `category` (`Mini Investigations`, `Science Explained`, `Visual Sciences`, or
  `Opinions & Reflections`)

`slug` and `status` are operational fields used for stable URLs and publication
safety. Change the status to `"published"` only after the final editorial
review. Public visitors can never read draft rows or write to this table.

Create `public/journals/<exact journal title>/` for every entry. The cover image
must be named `main` with a supported image extension, and the PDF must be named
`info.pdf`. Folder titles must be valid Windows folder names: do not use
`< > : " / \\ | ? *`, or end a title with a period or space. Store URL-encoded
hrefs in Supabase, for example:

```text
/journals/Soil%20Drainage%20Comparison/main.jpg
/journals/Soil%20Drainage%20Comparison/info.pdf
```

## Spotlight publishing workflow

Every row in `public.showcases` has a required `published_at` date. Set it to the
date the student or alumni spotlight becomes public. The monthly newsletter uses
this field to feature the two newest spotlights; `sort_order` can still be used
independently to control their order on the website.
