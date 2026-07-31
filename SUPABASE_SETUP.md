# Supabase content setup

The site reads editorial content from Supabase and keeps image files in
`public/photos`. If Supabase is not configured or a query fails, the checked-in
data files remain a safe fallback.

## 1. Create the project

Create a Supabase project and copy these values from its Connect panel into
`.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SECRET_KEY=your-sb-secret-key
```

Find the secret key under **Project Settings > API Keys > Secret keys**. If the
project only shows legacy keys, the seed script also accepts
`SUPABASE_SERVICE_ROLE_KEY` from the **Legacy API Keys** tab.

Never expose or commit either privileged key. The website does not use it; only
the one-time seed command does.

## 2. Create the tables and policies

Open the Supabase SQL Editor and run:

`supabase/migrations/202607310001_content.sql`

The migration enables Row Level Security. Anonymous visitors can select
published events and blogs plus public site content, but cannot write anything.

## 3. Seed the current content

```bash
npm run supabase:seed
```

This upserts the current events, blogs, showcases, galleries, leadership,
statistics, club information, mission pillars, and support areas. It does not
upload photos; existing `/photos/...` paths continue to be served by Vercel.

## 4. Configure Vercel

Add these two values to the Production, Preview, and Development environments:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Do not add the service-role key unless a trusted server-side maintenance job
specifically needs it.

Content queries are cached for five minutes. Supabase edits therefore appear on
the public site within approximately five minutes without a deployment.

## Content ownership

Supabase is the source of truth for:

- events and their gallery metadata
- blog posts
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
- fallback seed content used if Supabase is unavailable
