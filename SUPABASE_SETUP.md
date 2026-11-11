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
are managed separately in Resend rather than stored in Supabase. The newsletter
route uses a server-only service-role key for locked-down rate-limit and
single-use confirmation RPCs. The private content desk uses that same server-only
key to write content. Neither path exposes the key to browser code.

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

Then strip column duplicates out of JSON `data` payloads:

`supabase/migrations/202610180001_strip_duplicate_json_fields.sql`

Then add the shared, atomic newsletter-signup limiter:

`supabase/migrations/202608110002_newsletter_rate_limits.sql`

Finally, add draft-first publication status and public-read protection for
spotlights:

`supabase/migrations/202608110003_add_showcase_publication_status.sql`

Apply this migration before deploying the application version that selects the
new `showcases.status` column. Existing spotlight rows are backfilled as
published to preserve the current site; every spotlight created afterward
defaults to draft.

Then add the atomic single-use newsletter confirmation registry:

`supabase/migrations/202608110005_newsletter_confirmation_tokens.sql`

Apply the rate-limit and confirmation-token migrations before deploying the
newsletter endpoints. Otherwise signup and confirmation intentionally fail
closed with a service error.

The migrations enable Row Level Security. Anonymous visitors can select
published events, blogs, Journal entries, spotlights, and public site content,
but cannot write anything. Gallery rows are public only when they belong to the
home or about galleries, or to a published event, and only the approved public
site document keys are readable. Future schema changes should be added as new
migration files and deployed through the enabled Supabase GitHub integration.

## 3. Configure Vercel

Add these two values to the Production, Preview, and Development environments:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_JOURNAL_SUBMISSION_URL` (the public Google Form URL)
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; required for newsletter signup and the content desk)
- `SUPABASE_CONTENT_WEBHOOK_SECRET` (server-only; at least 32 random characters)
- `ADMIN_DASHBOARD_PATH` (server-only; required to open the content desk)
- `ADMIN_PASSWORD` (server-only; the desk password itself)
- `ADMIN_SESSION_SECRET` (server-only; at least 32 random characters)

Content queries use Next.js Cache Components with a five-minute refresh window.
They are also tagged by collection so Supabase edits can invalidate only the
affected content immediately.

## 4. Configure immediate content revalidation

In the Supabase Dashboard, create a Database Webhook for `INSERT`, `UPDATE`, and
`DELETE` on each public content table: `events`, `blog_posts`,
`journal_entries`, `showcases`, `gallery_items`, and `site_documents`. Point each
webhook to the deployed site's `POST /api/content/revalidate` endpoint. Set the
HTTP `Authorization` header to `Bearer <SUPABASE_CONTENT_WEBHOOK_SECRET>` and the
`Content-Type` header to `application/json`.

Use the same random secret in Supabase and the Vercel Production, Preview, and
Development environments. The endpoint rejects missing or short secrets,
non-public schemas, unsupported tables, non-JSON requests, and payloads over
32 KiB. It uses immediate tag expiry because the request comes from an external
content system. Gallery and site-document changes are narrowed further using
the current and previous row values; if a DELETE webhook omits those values,
the handler safely invalidates the corresponding collection family.

If the webhook is temporarily unavailable, the five-minute cache lifetime is
the fallback, so published content still converges without a deployment.

The rate-limit table stores only one-way SHA-256 key hashes and short fixed-window
counters; it does not store raw email addresses or IP addresses. Expired counters
are deleted by the atomic RPC. Anonymous and authenticated Supabase roles have no
table access and cannot execute the function.

The confirmation registry likewise stores only SHA-256 token fingerprints,
expiry/consumption timestamps, and delivery state—never email addresses or raw
tokens. Its conditional consume RPC is the concurrency boundary: exactly one
request can claim a pending token. Consumed tokens are terminal even after an
ambiguous Resend failure, so retry requires a fresh signup and confirmation.
The daily privacy-cleanup RPC removes expired registry rows along with limiter
buckets.

## 5. Open the private content desk

The content desk is the editor for every Supabase record the public site reads:
events, blog posts, journal entries, spotlights, gallery photos, officers, club
information, statistics, mission pillars, and support areas. It is not linked
from the public navigation, sitemap, or robots file. Pages send `noindex` and
the response includes `X-Robots-Tag: noindex, nofollow, noarchive`.

Set these server-only Vercel environment variables for Production, Preview, and
Development:

| Variable | Value |
| --- | --- |
| `ADMIN_DASHBOARD_PATH` | One URL segment, 20–80 characters, lowercase letters, numbers, and hyphens. `openssl rand -hex 16` is a good generator. Do not use a public route name. |
| `ADMIN_PASSWORD` | The password editors will type, 12–256 characters. Store the password itself. The server hashes both sides with scrypt and compares the digests in constant time. |
| `ADMIN_SESSION_SECRET` | At least 32 random characters. It signs the HTTP-only session cookie. |
| `SUPABASE_SERVICE_ROLE_KEY` | Already required for newsletter RPCs. The desk uses it only on the server. |
| `NEXT_PUBLIC_SUPABASE_URL` | Already required. The desk never sends the service-role key to the browser. |

If any of the three `ADMIN_*` values is missing or too short, every visit to
the desk path returns the public 404 page.

Open:

```text
https://your-production-domain.example/<ADMIN_DASHBOARD_PATH>
```

Bookmark that URL. A wrong password is rejected, waits before answering, and
after five failures in 15 minutes the server asks the editor to wait. A correct
password sets an HTTP-only, SameSite=Lax cookie for 12 hours. The cookie is
Secure in production. Changing `ADMIN_PASSWORD` signs out existing sessions.

Photos and journal PDFs are files in this repository (`public/photos` and
`public/journals`), not objects in Supabase Storage. The desk asks for those
paths. It does not upload files, because a Vercel server cannot add files to
the deployed site.

Drafts stay off the public site. Publishing still has to satisfy the same
checks the website uses. Saving a record expires the matching content cache so
the public pages refresh without a new deployment.

The in-memory failure counter is per server instance. The scrypt comparison and
the delay on every failed attempt still apply on every instance.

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

Create every `public.showcases` row with `status = 'draft'` (the database
default), and set its required `published_at` date to the intended public date.
Complete and review the story and deployed portrait before changing the status
to `published`. Anonymous visitors cannot read a draft row, and the application
also filters drafts defensively. The monthly newsletter uses `published_at` to
feature the two newest published spotlights; `sort_order` can still be used
independently to control their order on the website.
