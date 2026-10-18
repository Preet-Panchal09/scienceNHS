# Content, Supabase, and validation

## Why content is split between Supabase and Git

The site needs two kinds of change:

- Editors need to update dates, titles, descriptions, ordering, and publication
  status without rebuilding React components.
- Large media files and application rules need version history, review, and a
  deployment process.

Supabase therefore stores editorial records and paths. Git stores the files at
those paths plus the code that decides what is safe and complete enough to show.

## Calendar rules

Calendar dates are interpreted in `America/Indiana/Indianapolis`, the chapter's
local time zone. Database `date` values and content fields in `YYYY-MM-DD` form
are date-only values: do not convert them through browser-local midnight or UTC
timestamps. Use `src/lib/dates.ts` for parsing, formatting, current-day, and
current-month boundaries.

The chapter school year begins on August 1. July 31, 2026 belongs to the
2025-26 archive; August 1, 2026 begins the 2026-27 archive. Events and blog
posts use this same rule.

```mermaid
flowchart LR
    Editor["Editor changes a Supabase row"] --> Row["Text, status, dates, file paths"]
    Maintainer["Maintainer commits media"] --> Public["public/photos or public/journals"]
    Row --> Loader["src/lib/content.ts"]
    Public --> Loader
    Loader --> Validator["Feature publication validator"]
    Validator -->|Valid| Page["Public page"]
    Validator -->|Incomplete or unsafe| Hidden["Record stays hidden"]
```

## Supabase client and permissions

`src/lib/supabase/server.ts` creates one server-side Supabase client. It accepts
the modern public publishable-key environment variables and a few older aliases.
The client does not persist or refresh a user session because public visitors do
not authenticate through this site.

Public content intentionally uses a public key, not a service-role key. Database
Row Level Security (RLS) is the enforcement boundary:

- anonymous and authenticated roles can select approved public content;
- they cannot insert, update, or delete content through the website;
- the service role retains administrative access outside the public app.

Do not solve a content permission error with the service-role key. Diagnose the
migration and policy state instead. The only application exception is the
separate server-only client in `src/lib/supabase/service-role.ts`, used by the
newsletter limiter to call a single RPC that public roles cannot execute.

## Current tables

### `events`

Important columns:

- `id`: primary key and public `/events/[id]` segment;
- `status`: `draft` or `published`;
- `category`: filter and color category;
- `event_date`: sortable database date and the only event calendar date
  (display month/day/year are derived from this column);
- `featured`: editorial flag;
- `gallery_collection`: optional key connecting gallery rows;
- `data`: JSON object containing display-only typed `Event` fields (title,
  time, location, descriptions, images, optional detail sections). Do not
  put `id`, `status`, `category`, `featured`, `date`, or gallery keys in
  JSON—those live only in columns;
- `updated_at`: maintained by a database trigger.

Only rows with `status = 'published'` are readable publicly. Application
validation is stricter than that policy and can still hide an incomplete row.

### `blog_posts`

Important columns:

- `slug`: primary key and public `/blogs/[slug]` segment;
- `status`: `draft` or `published`;
- `published_at`: sortable publication date;
- `data`: JSON object containing title, category, author, excerpt, images, and
  typed body blocks. Do not put `slug`, `status`, or publication dates in JSON;
- `updated_at`: trigger-maintained timestamp.

The public policy exposes only published rows.

### `journal_entries`

Journal content uses explicit columns instead of a general JSON document:

- `slug`, `status`, `category`, and `published_at`;
- `title`;
- `cover_image_href`;
- `short_summary`;
- `long_summary`;
- `pdf_href`;
- `updated_at`.

Database checks ensure that a published row has its essential text and expected
`/journals/.../main.*` and `/journals/.../info.pdf` path patterns. Application
validation adds stricter sentence counts, date checks, filename rules, and exact
directory matching.

### `showcases`

Each spotlight has:

- `id`;
- `status`: `draft` or `published`, defaulting to `draft`;
- `sort_order` for website display ordering;
- `published_at` for newsletter recency;
- `data` with name, group, class year, focus, path, quote, contribution, and
  photo information. Do not put `id`, `status`, `published_at`, or `sort_order`
  in JSON;
- `updated_at`.

Only published rows are readable by public clients. The loader also requests
published rows explicitly, runtime validation rejects unsupported statuses, and
the application filters drafts again before display or newsletter selection.
The application additionally hides four known placeholder-photo records. A real
published row must use a real photo path to replace the empty state.

### `gallery_items`

Each row has a composite primary key of `collection_key` and `sort_order`, plus
a JSON `data` object matching `GalleryItem` display fields only (no collection
or sort keys inside JSON).

Public access is limited to:

- collection `home`;
- collection `about`;
- a collection referenced by a published event.

This prevents someone from learning the path or caption of a draft event's
photos simply by querying the general gallery table.

### `site_documents`

This key/value JSON table contains whole small documents. Public RLS permits
only these keys:

- `club_info`;
- `stats`;
- `leadership`;
- `mission_pillars`;
- `future_support_areas`.

`loadClubInfo()` merges the editable document with repository-owned navigation
and event colors. It also contains a backward-compatible fallback that converts
the legacy single `contact` sponsor into a one-item `sponsors` array.

## How `content.ts` maps rows

Database shape and application shape are deliberately not identical. The loader
owns the translation:

- Event `id`, `status`, `category`, `featured`, `event_date`, and
  `gallery_collection` come only from indexed columns. Display date is derived
  from `event_date`; JSON must not repeat those fields.
- Event galleries are loaded once, grouped in a `Map`, and attached to their
  owning events rather than queried one event at a time.
- Blog `slug`, `status`, and `publishedAt` come from indexed columns and the rest
  comes from JSON.
- Journal entries are constructed entirely from explicit columns.
- Spotlight `id`, `status`, and `publishedAt` come from the explicit indexed
  columns; display-only profile fields come from JSON.

Each raw reader throws a descriptive error when Supabase returns an error. A
missing required site document also throws instead of silently substituting
fake content.

## Publication validation

Supabase RLS answers: “May the public key read this row?” Application validation
answers: “Is this content complete and safe enough for the site to render?” Both
layers are required.

### Events

`isPublishedEvent()` requires:

- `status` to be `published`;
- a lowercase, hyphen-separated safe `id`;
- a valid calendar date and supported month spelling;
- title, short description, location, display time, and primary image;
- a safe local primary-image path;
- safe local gallery paths with nonempty labels.

`getPublishedEvents()` filters with that rule. `getNextEvent()` sorts valid
future events by date and returns a built-in “coming soon” card when there is no
future event.

### Blogs

`isPublishedBlog()` requires:

- published status and safe slug;
- real publication date;
- title, author, excerpt, cover image, and cover alt text;
- a safe local cover-image path;
- a nonempty body whose blocks match their type;
- nonempty list items and safe local paths/alt text for image blocks.

Published blogs are sorted newest first. `toBlogSummary()` intentionally removes
the full body before sending cards to a Client Component and adds calculated
reading time.

### Journal entries

`isPublishedJournalEntry()` requires:

- published status, safe slug, and real date;
- a filesystem-safe title;
- a short summary of one or two sentences;
- a long summary of four or five sentences;
- a cover path in the exact title-derived directory, named `main` with a
  supported image extension;
- a PDF path in that directory named exactly `info.pdf`.

For a title `Soil Drainage Comparison`, the required shape is:

```text
public/journals/Soil Drainage Comparison/
  main.jpg
  info.pdf

Supabase paths:
  /journals/Soil%20Drainage%20Comparison/main.jpg
  /journals/Soil%20Drainage%20Comparison/info.pdf
```

The Windows folder title cannot contain `< > : " / \ | ? *`, end with a period,
or end with a space.

### Spotlights

Supabase exposes only spotlight rows with `status = 'published'`.
`getVisibleShowcases()` also requires published status and hides records that
still point to one of the four placeholder SVG profiles. `getRecentShowcases()`
then rejects invalid dates, sorts newest first using `publishedAt`, and applies
the requested limit. The website's `sort_order` and the newsletter's date order
are therefore independent.

## Local asset rules

Paths beginning with `/` map into the repository's `public/` directory. For
example:

```text
Browser URL:  /photos/events/Egg_Drop-25-26/main.jpg
Repository:   public/photos/events/Egg_Drop-25-26/main.jpg
```

`isLocalImagePath()` rejects protocol-relative paths, backslashes, parent-path
segments, spaces, query strings, and fragments. Store web paths with forward
slashes and URL-encode spaces when needed.

Adding a database path does not upload a file. Adding a file does not create a
Supabase record. Both sides must be complete before publication.

## Schema changes

Make every database change as a new timestamped SQL file in
`supabase/migrations/`. Do not edit an applied migration to change history.

A safe schema change normally includes:

1. adding or changing columns/constraints;
2. backfilling existing rows when necessary;
3. updating RLS grants and policies;
4. adding indexes for public filters or ordering;
5. updating TypeScript row interfaces and public types;
6. updating loaders, validation, tests, setup docs, and this guide;
7. deploying through the configured Supabase integration and verifying Preview
   before Production.

Be especially careful with `not valid` constraints: PostgreSQL applies them to
new/changed rows but does not certify old rows until they are explicitly
validated.
