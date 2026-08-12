# Routes and features

## Home

`src/app/page.tsx` loads club information, all events, the home gallery, and
mission pillars in parallel. It uses `getNextEvent()` to show the nearest valid
future event or a repository-defined “coming soon” placeholder.

The page itself remains server-rendered. The home gallery becomes interactive
through `HomeGallerySection`, which owns only the selected-image state and opens
`BentoLightbox`.

When changing the home page, remember that its prominent event card depends on
both Supabase event data and the event publication validator. A row marked
published can still disappear if it has an invalid date or image path.

## About

`src/app/about/page.tsx` loads four site-document/gallery sources in parallel:

- club information;
- statistics;
- leadership;
- the about gallery.

It renders club facts, the founder story, leadership cards, and a photo carousel.
The page maps generic `GalleryItem` records into the card shape expected by the
carousel; the transformation is presentation-only and does not modify content.

## Events

### Archive page

The server page loads only published events, converts them to `EventSummary`,
and provides today's date in the club's Indiana timezone.

The Client Component:

1. derives a school year beginning in September;
2. sorts available school years newest first;
3. sorts events inside each year by date;
4. divides each year into Upcoming and Past using the server-provided date;
5. lets visitors switch years without another network request.

### Detail page

`src/app/events/[id]/page.tsx` prepares static params from published events,
builds record-specific metadata, and renders `EventDetail`.

`EventDetail` is intentionally flexible. Beyond required card data, an event may
have gallery photos, activities, goals, learning objectives, skills, highlights,
impact/statistics, timeline items, lessons, quotes, related event IDs, CTA copy,
and a custom status badge. Empty optional sections are not rendered.

The server-provided date also selects the presentation. Events dated today or
later use future-facing headings and calls to action. If they have no gallery,
the detail page renders a before-the-event planning checklist rather than a
missing-photo state. Past events retain the recap and photo-record presentation;
edit their descriptions from future to past tense after they occur.

Related event links come from the full published event list. Keep
`relatedEventIds` synchronized with real stable IDs.

## Monthly blog

The archive page passes `BlogSummary[]` into `blogs-client.tsx`. The browser
groups posts into August-based school years and then by `YYYY-MM` month. Full
article bodies never need to reach the archive browser payload.

The detail page renders typed blocks through `BlogDetail`:

- paragraphs;
- headings;
- lists;
- quotes with optional attribution;
- local images with alt text and optional captions.

This structured body model avoids storing arbitrary untrusted HTML in Supabase.
Add a new block type only by updating the TypeScript union, validator, detail
renderer, tests, and editorial documentation together.

## Science NHS Journal

The Journal has two reading experiences:

- The archive's Client Component searches titles and summaries, filters by the
  four categories, and opens a native `<dialog>` preview with a PDF download.
- `/journal/[slug]` is a stable shareable page with related entries from the same
  category.

The list page receives `JournalSummary[]`, which is the public entry shape minus
only `status`. It also receives a validated Google Form URL. If the configured
URL is not HTTPS on `forms.gle` or `docs.google.com`, `src/lib/site.ts` turns it
into an empty string so the submission component can avoid an unsafe link.

## Student and alumni spotlights

`/showcases` is server-rendered. It filters out known placeholder-photo records
and either displays real spotlight cards or a designed “coming soon” state.

The nomination link is another validated Google Form URL. Website display order
uses `sort_order`; newsletter feature order uses `published_at`.

## Support page

The route remains `/donate` for future continuity, but its current behavior is
informational:

- it clearly states donations are not open;
- it explains future support areas loaded from Supabase;
- it warns visitors not to send payment information;
- it links to the support section of the Terms;
- it offers sponsor contact links.

Do not add a payment button or claim tax deductibility without completing the
approval and policy steps in `LEGAL_REVIEW_CHECKLIST.md`.

## Legal routes

The legal section has a nested layout that loads club information for navigation
and footer use. `LegalDocument` gives the detailed policy pages consistent
structure and optional effective/review dates.

Policy text describes the actual site behavior at a point in time. Any new data
collection, tracking, embedded service, registration, or payment feature must be
reviewed against the privacy notice and terms before launch.

## Navigation and footer

Navigation links come from `src/config/site.ts`. `Nav` removes the support link
from the normal list and renders it as a separate emphasized action. It uses the
current pathname to set `aria-current`, manages a collapsible mobile menu, and
returns keyboard focus to the menu button when Escape closes the menu.

The footer loads club information itself and renders:

- site identity and chapter facts;
- navigation and policy links;
- every sponsor and their contact information;
- an inline newsletter signup;
- copyright and legal information.

## Newsletter invitation

The root layout renders `NewsletterPopup` on every page. It waits 12 seconds,
then opens only if the browser has not stored the key
`snhs-newsletter-invitation-v1`.

Dismissal and successful signup write `dismissed` or `subscribed` to
`localStorage`. The dialog locks body scrolling, focuses its close button, traps
Tab focus, closes on Escape/backdrop click, and respects the visitor's decision
across later pages in that browser.

The same `NewsletterSignup` form is reused in the popup and footer.

## Galleries and image handling

Images use Next.js image optimization through `ImageWithSkeleton` or direct
`next/image`. Prominent first images can be eager/high-priority; later cards are
lazy.

PhotoSwipe powers full-size viewing. `BentoLightbox` builds optimized `/_next/image`
sources for the viewer instead of downloading original full-resolution files
unnecessarily. The interaction verification script explicitly checks this.

## SEO and metadata

The root layout supplies default title, description, application name, Google
verification, Open Graph, and Twitter metadata. Individual pages provide titles,
descriptions, and canonical URLs.

Dynamic detail pages add matching record-specific Open Graph and Twitter cards.
Missing records return “not found” metadata with search indexing disabled.

The root layout publishes one `Organization` JSON-LD identity. Event detail
pages link an `Event` to that organizer, monthly blog pages publish a
`BlogPosting`, and Journal pages publish an `Article` with its PDF as associated
media. `src/lib/structured-data.ts` owns both the schema builders and the
hardened serializer used by `JsonLdScript`.

Structured-data content assumptions are intentionally conservative:

- only records that pass the existing publication validators reach detail
  routes or structured data;
- an event `startDate` is its validated calendar date because event times are
  currently display text rather than machine-readable zoned timestamps;
- blog bylines are represented as people, while Journal entries use the chapter
  as author because Journal records do not currently store an author field;
- canonical URLs, images, and PDFs are resolved against `NEXT_PUBLIC_SITE_URL`,
  so production must configure the canonical origin; and
- JSON-LD text escapes HTML-significant characters before entering the native
  script element, including content sourced from Supabase.

`sitemap.ts` combines:

- fixed public pages;
- published event detail URLs;
- published blog detail URLs;
- published Journal detail URLs.

`robots.ts` permits crawling and points at the generated sitemap. Spotlights do
not have individual detail routes, so they contribute only the fixed
`/showcases` URL.

## Design system and accessibility

The design is an editorial, community-specific system rather than a generic SaaS
theme. `globals.css` supplies red/ink/paper tokens, type roles, subtle texture,
hairlines, limited motion, and reusable action classes.

Accessibility choices already present include:

- visible `:focus-visible` outlines;
- reduced-motion handling;
- semantic headings, figures, sections, and landmarks;
- labeled menus, filters, dialogs, carousels, and forms;
- meaningful image alt text and decorative empty alt text;
- keyboard-close and focus behavior for interactive overlays;
- text alternatives for newsletter email HTML.

Preserve these behaviors when changing visuals. For any UI build, redesign, or
review, follow the repository's `craft-ui` requirement as well as the legal
accessibility checklist.
