# Project map

This map explains responsibilities rather than every line or CSS class. Start
with the top-level folders, then use the detailed tables when you need to locate
the owner of a behavior.

## Top-level structure

```text
ScienceNHSDonorPlatform/
|-- docs/codebase-guide/      Maintainer handbook
|-- public/                   Files served directly by URL
|-- scripts/                  Manual and browser-verification tools
|-- src/
|   |-- app/                  Routes, layouts, route APIs, global styling
|   |-- components/           Reusable page and interaction components
|   |-- config/               Repository-owned visual/navigation config
|   |-- data/                 Shared TypeScript data contracts and constants
|   `-- lib/                  Data access, validation, transformations, services
|-- supabase/migrations/      Database schema and security policy history
|-- .env.example              Safe environment-variable template
|-- next.config.ts            Next.js and security-header configuration
|-- package.json              Dependencies and normal project commands
|-- PROJECT_BRIEF.md          Product goals and editorial/design direction
|-- README.md                 Short setup and operations reference
`-- SUPABASE_SETUP.md         Database and publishing setup
```

Generated or local-only folders should not be treated as source code:

- `.next/` is Next.js build/development output.
- `node_modules/` contains installed dependencies and the patched Next.js docs.
- `graphify-out/` is an architecture-analysis artifact.
- `.env.local` contains local configuration and may contain secrets.
- `tmp/` and verification screenshots/reports are temporary artifacts.

## Routes

| URL | File | Responsibility |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Home page, mission pillars, gallery, and next event |
| `/about` | `src/app/about/page.tsx` | Club facts, founder, leadership, and gallery |
| `/events` | `src/app/events/page.tsx` | Loads event summaries and delegates archive filtering to the client |
| `/events/[id]` | `src/app/events/[id]/page.tsx` | Event metadata and full event detail page |
| `/blogs` | `src/app/blogs/page.tsx` | Loads blog summaries for a school-year/month archive |
| `/blogs/[slug]` | `src/app/blogs/[slug]/page.tsx` | Blog metadata and full article |
| `/journal` | `src/app/journal/page.tsx` | Journal search, category filters, lightbox, and submission CTA |
| `/journal/[slug]` | `src/app/journal/[slug]/page.tsx` | Stable shareable Journal detail URL |
| `/showcases` | `src/app/showcases/page.tsx` | Visible student/alumni spotlights and nomination CTA |
| `/donate` | `src/app/donate/page.tsx` | Future-support explanation; intentionally no payments |
| `/legal` | `src/app/legal/page.tsx` | Policy index |
| `/legal/terms` | `src/app/legal/terms/page.tsx` | Terms of Use |
| `/legal/privacy` | `src/app/legal/privacy/page.tsx` | Privacy Notice |
| `/legal/accessibility` | `src/app/legal/accessibility/page.tsx` | Accessibility Statement |
| `/api/newsletter/subscribe` | `src/app/api/newsletter/subscribe/route.ts` | Validates signup and calls Resend |
| `/api/newsletter/confirm` | `src/app/api/newsletter/confirm/route.ts` | Verifies explicit double opt-in before activating a Resend Contact |
| `/api/newsletter/draft` | `src/app/api/newsletter/draft/route.ts` | Authenticated monthly Broadcast draft generation |
| `/sitemap.xml` | `src/app/sitemap.ts` | Static and published dynamic URLs for search engines |
| `/robots.txt` | `src/app/robots.ts` | Crawler rules and sitemap location |
| `/<ADMIN_DASHBOARD_PATH>` | `src/app/[desk]/` | Private content desk. Unlisted, noindex, and absent unless the server env is configured |

## `src/lib`: behavior and service layer

| File | Purpose |
| --- | --- |
| `content.ts` | The central server-only gateway to Supabase. Joins event galleries, maps database columns into TypeScript shapes, and defines five-minute caches. |
| `supabase/server.ts` | Creates one reusable public Supabase client from environment variables. Disables browser-session behavior because it runs on the server. |
| `content-validation.ts` | Small security-oriented validators for URL segments, local image paths, and HTTPS URLs. |
| `events.ts` | Parses dates, determines school years, validates publication readiness, chooses the next event, and creates event summaries/links. |
| `blogs.ts` | Validates blog content and dates, sorts published posts, calculates reading time, creates links, and removes article bodies from summary payloads. |
| `journal.ts` | Enforces Journal titles, summary lengths, asset naming, publication dates, links, and summary shapes. |
| `showcases.ts` | Hides placeholder profiles and selects the newest valid spotlights. |
| `dates.ts` | Strict date-only parsing and timezone-aware date-key generation. |
| `site.ts` | Resolves the canonical site origin and validates configured Google Form URLs. |
| `newsletter.ts` | Chooses content for a monthly issue and renders safe responsive HTML plus plain text. |
| `newsletter-consent.ts` | Creates and verifies signed, expiring confirmation tokens. |
| `newsletter-confirmation-store.ts` | Registers and atomically consumes single-use confirmation fingerprints through service-role RPCs. |
| `resend-marketing.ts` | Calls Resend Contacts, Segments, Emails, and Broadcast APIs. |
| `newsletter-command.ts` | Makes the authenticated HTTP request used by the local draft command. |
| `rate-limit.ts` | Shared Supabase-backed fixed-window limiter using keyed identity and email hashes. |
| `utils.ts` | Shared `cn()` helper for combining conditional Tailwind class names. |

The `.test.ts` files next to these modules are executable examples of the
expected behavior. When you change a helper's contract, change its tests in the
same commit.

## `src/data` and `src/config`

`src/data/types.ts` is the vocabulary of the application. It defines the exact
shape of events, blogs, Journal entries, spotlights, galleries, leadership,
statistics, mission pillars, support areas, and club information. These types do
not validate database data at runtime; they guide TypeScript during development.
The runtime filters in `src/lib` are still necessary.

`src/data/journal.ts` holds the four allowed Journal categories as a typed list.

`src/config/site.ts` contains repository-owned configuration:

- primary navigation links;
- event-category display colors.

Those values are code/configuration rather than ordinary editorial content, so
they are intentionally not edited in Supabase.

## Components

### Shared shell

| Component | Purpose |
| --- | --- |
| `nav.tsx` | Responsive navigation, active-route state, mobile menu, and support CTA |
| `footer.tsx` | Site identity, links, sponsor contacts, policy links, and compact newsletter form |
| `newsletter-signup.tsx` | Reusable signup form plus the delayed invitation dialog |
| `scroll-reveal.tsx` | Adds viewport reveal attributes while respecting reduced-motion preferences |
| `image-with-skeleton.tsx` | Standard wrapper around optimized Next.js images |

### Feature presentation

| Component | Purpose |
| --- | --- |
| `event-detail.tsx` | Builds a rich event page from optional event fields and related events |
| `blog-detail.tsx` | Renders typed blog body blocks and neighboring stories |
| `journal-entry-detail.tsx` | Renders the shareable Journal page and related entries |
| `journal-submission-cta.tsx` | Safe external link to the Journal submission form |
| `sponsor-contact-links.tsx` | Reusable sponsor email display |
| `home-gallery-section.tsx` | Home bento gallery and lightbox state |
| `photo-carousel.tsx` | Event photo carousel with lightbox opening |
| `bento-gallery-client.tsx` | PhotoSwipe adapter and optimized image slide construction |
| `ui/bento-grid.tsx` | Generic bento grid/card layout primitives |
| `ui/carousel-card.tsx` | About-page carousel and lightbox |

Route-local client components live beside their pages:

- `events/events-client.tsx` groups published events by September-based school
  year and splits each year into upcoming and past.
- `blogs/blogs-client.tsx` groups published posts by school year and month.
- `journal/journal-client.tsx` owns search, category filtering, the preview
  dialog, and empty states.

## Styling

`src/app/globals.css` is both the Tailwind 4 entry point and the design-token
source. It imports Tailwind and PhotoSwipe styles, then defines:

- color variables in OKLCH;
- body, display, and monospace font roles;
- radius, easing, and shadow tokens;
- reusable action, underline, tooltip, image, grain, and divider classes;
- scroll, newsletter-dialog, and Journal-dialog animations;
- PhotoSwipe visual overrides;
- reduced-motion behavior.

Most components use Tailwind utility classes directly. Change global tokens when
you want a system-wide visual change; change component classes when the change is
specific to one feature.

## Database migrations

Migration filenames are chronological and should never be rewritten after they
have been applied:

| Migration | Result |
| --- | --- |
| `202607310001_content.sql` | Core content tables, update triggers, indexes, grants, and initial RLS policies |
| `202608010002_journal.sql` | Journal table, category constraint, RLS, and indexes |
| `202608090003_harden_public_content.sql` | Restricts public galleries and site documents to approved records |
| `202608090004_add_club_sponsor_amy_ho.sql` | Migrates club information from one sponsor to a sponsor list |
| `202608090005_restrict_rls_auto_enable.sql` | Revokes public execution of an internal RLS helper if it exists |
| `202608090006_simplify_journal_entries.sql` | Adds explicit Journal content columns and publication constraints |
| `202608090007_remove_legacy_journal_columns.sql` | Removes superseded Journal JSON and featured columns |
| `202608100001_add_showcase_published_at.sql` | Adds reliable spotlight publication dates for newsletter ordering |
| `202610180001_strip_duplicate_json_fields.sql` | Removes column fields duplicated inside JSON `data` payloads |
| `202608110002_newsletter_rate_limits.sql` | Adds shared atomic newsletter-signup quotas |
| `202608110003_add_showcase_publication_status.sql` | Adds draft-first spotlight publication status and RLS |
| `202608110004_newsletter_privacy_cleanup.sql` | Adds scheduled cleanup for expired newsletter privacy records |
| `202608110005_newsletter_confirmation_tokens.sql` | Adds an atomic single-use confirmation registry without storing email addresses |

## Scripts and verification tools

| Script | Purpose |
| --- | --- |
| `scripts/create-newsletter-draft.ts` | Loads `.env.local` and requests a protected draft from the deployed site |
| `scripts/interaction-verify.mjs` | Uses Playwright on mobile and desktop to verify navigation, event filtering, dynamic event pages, and photo lightboxes |
| `scripts/legal-verify.mjs` | Checks legal/support routes, content markers, overflow, navigation, policy links, and screenshots |
| `scripts/performance-audit.mjs` | Captures page timings, resource sizes, web-vital observations, errors, and screenshots |

Only the newsletter script has an npm shortcut today. The browser scripts are
specialized tools and expect a running site plus an output directory argument.
