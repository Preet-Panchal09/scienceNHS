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

Public content does not need a secret or service-role key. The newsletter signup
endpoint does require `SUPABASE_SERVICE_ROLE_KEY`; keep it server-only and add it
only through the deployment environment settings.

## 2. Create the tables and policies

The tracked schema is:

`supabase/migrations/202607310001_content.sql`

It enables Row Level Security. Anonymous visitors can select published events
and blogs plus public site content, but cannot write anything. Future schema
changes should be added as new migration files and deployed through the enabled
Supabase GitHub integration.

## 3. Configure Vercel

Add these two values to the Production, Preview, and Development environments:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; required for newsletter subscribers)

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
- private newsletter subscribers (accessible only to the service role)

The repository remains the source of truth for:

- image files in `public/photos`
- TypeScript types and validation
- navigation destinations
- event category colors and other visual configuration
