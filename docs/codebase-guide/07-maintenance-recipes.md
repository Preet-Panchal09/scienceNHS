# Maintenance recipes

These recipes assume you have basic Git and Supabase access. Use drafts and a
Preview deployment whenever a change affects public content.

## Add or update an event

1. Choose a stable lowercase hyphenated `id`, such as
   `elementary-science-night-26-27`. It becomes `/events/<id>`.
2. Add the main image and any gallery images under an event folder in
   `public/photos/events/`.
3. Commit/deploy the files before expecting production Supabase paths to work.
4. Create or update the `events` row in Supabase with `status: draft`.
5. Fill indexed columns: `id`, `category`, `event_date`, `featured`, and optional
   `gallery_collection`.
6. Fill the `data` JSON using the `Event` interface in `src/data/types.ts`.
   Required public fields include title, date, time display, location name,
   short description, and primary image.
7. If the event has a gallery, create ordered `gallery_items` rows using the
   exact collection key referenced by the event. Prefer the automated script in
   [Generate event gallery items](#generate-event-gallery-items). Every item needs
   a safe image path and nonempty label.
8. Add optional detail sections only when real content exists. Empty arrays are
   acceptable but unnecessary.
9. Preview the row's paths and content, then change status to `published`.
10. Verify the archive, detail page, home next-event card, sitemap, and—when
    relevant—the newsletter draft after the cache refreshes.

Do not change an existing event ID casually. Add a redirect first if a URL truly
must change.

### Publish an upcoming event

There is no separate upcoming-event flag. A published event whose date is today
or later in the chapter's Indiana timezone automatically receives the upcoming
card and detail-page treatment. The page uses future-facing labels, shows its
calendar actions, and replaces an absent gallery with useful arrival and update
information instead of an empty photo placeholder.

1. Add and deploy a real event image at a stable path such as
   `public/photos/events/elementary-science-night-26-27/main.jpg`. This can be a
   flyer, venue image, or relevant chapter photo; a gallery is not required.
2. In the Supabase `events` table, create the row as `draft` with:

   - `id`: `elementary-science-night-26-27`;
   - `category`: `Outreach`, `Internal`, `Community`, or `Fundraiser`;
   - `event_date`: the real date in `YYYY-MM-DD` form;
   - `featured`: `true` or `false`;
   - `gallery_collection`: leave null unless preview images are ready.

3. Use this minimal upcoming-event shape for the `data` JSON, replacing every
   example value with confirmed information:

```json
{
  "title": "Elementary Science Night",
  "date": { "month": "October", "day": "8", "year": 2026 },
  "time": {
    "display": "6:00–8:00 PM",
    "start": "6:00 PM",
    "end": "8:00 PM",
    "duration": "2 hours"
  },
  "location": {
    "name": "Center Grove Elementary School",
    "address": "Replace with the confirmed street address"
  },
  "descriptions": {
    "short": "Science NHS members will lead hands-on stations for elementary students and their families.",
    "summary": "Join Center Grove Science NHS for an evening of approachable, hands-on science built for young learners and their families.",
    "purpose": "We are hosting this event to help younger students experience science as something they can test, build, and enjoy.",
    "details": "Guests can expect student-led activity stations, simple demonstrations, and time to ask questions."
  },
  "primaryImage": "/photos/events/elementary-science-night-26-27/main.jpg",
  "organizers": ["Center Grove Science NHS"],
  "participants": ["Elementary students", "Families"],
  "highlights": [
    "Hands-on science stations",
    "Student-led demonstrations",
    "Activities designed for young learners"
  ],
  "learningObjectives": [
    "Ask a testable question and make an observation",
    "Connect a visible result to a scientific idea"
  ]
}
```

4. Make `event_date` and `data.date` describe the same calendar day. The column
   controls database ordering; the JSON date controls validation and display.
5. Keep the wording future-facing. For an upcoming event, `purpose` appears
   under “Why we're hosting it,” `details` appears under “What to expect,” and
   `highlights` appears under “What to look forward to.” Optional activities,
   objectives, and planned numeric facts render only when supplied.
6. Change `status` to `published`, then verify the Upcoming Events section,
   `/events/<id>`, both calendar links, the home-page next-event card, and the
   newsletter preview if one is being prepared.
7. After the event, update the descriptions to past tense and add real gallery,
   impact, lessons, and recap content when available. Once the date is in the
   past, the same page automatically switches to the recap presentation.

Do not publish guessed details. Keep the row as a draft until its date, display
time, location, description, and primary image are real and reviewable.

### Generate event gallery items

After the photos are committed under `public/photos/events/<folder>/`, use the
interactive generator instead of typing each Supabase row by hand.

**Prerequisites**

- Photos live in a folder under `public/photos/events/` (no spaces in folder or
  file names; paths must stay root-relative and safe).
- `main.*` is the primary/cover image and is skipped by default.
- `.env.local` includes `NEXT_PUBLIC_SUPABASE_URL` and
  `SUPABASE_SERVICE_ROLE_KEY` (writes require the service role).

**Commands**

```bash
# Interactive: lists folders and asks which one to use
npm run gallery:event

# Specific folder, preview only (no Supabase writes)
npm run gallery:event -- --folder=Morning_Meetings-Graham-Cracker-Houses-25-26 --dry-run

# Replace any existing rows for that collection, then insert
npm run gallery:event -- --folder=Morning_Meetings-Graham-Cracker-Houses-25-26 --replace
```

**What the script writes**

Each photo becomes one `gallery_items` row:

| Column | Value |
| --- | --- |
| `collection_key` | `event:<folder-name>` |
| `sort_order` | sequential from `0` (or `--start-order`) |
| `data.image` | `/photos/events/<folder>/<file>` |
| `data.label` | humanized folder name plus 1-based index |
| `data.width` / `data.height` | read from the file with sharp |
| `data.aspect` | `aspect-[width/height]` |
| `data.sublabel` | `Event Gallery` |

Example for `public/photos/events/Morning_Meetings-Graham-Cracker-Houses-25-26/IMG_3812.JPG`:

```json
{
  "collection_key": "event:Morning_Meetings-Graham-Cracker-Houses-25-26",
  "sort_order": 5,
  "data": {
    "image": "/photos/events/Morning_Meetings-Graham-Cracker-Houses-25-26/IMG_3812.JPG",
    "label": "Morning Meetings Graham Cracker Houses 25 26 6",
    "width": 1536,
    "height": 2048,
    "aspect": "aspect-[1536/2048]",
    "sublabel": "Event Gallery"
  }
}
```

**After the script runs**

1. Set the matching event’s `gallery_collection` column to the same
   `event:<folder-name>` key if it is not already linked.
2. Optionally edit individual labels, captions, or `alt` text in Supabase for
   better accessibility.
3. Confirm the event detail page shows the gallery after cache refresh.

**Useful flags**

| Flag | Purpose |
| --- | --- |
| `--folder=<name>` | Skip the interactive picker |
| `--dry-run` | Print rows without writing |
| `--replace` | Delete existing rows for the collection first |
| `--include-main` | Also insert `main.*` (normally excluded) |
| `--start-order=<n>` | First `sort_order` value (default `0`) |

If existing rows already use the target `sort_order` values, the script stops
unless you pass `--replace` or a higher `--start-order`.

## Add a blog post

1. Choose a stable lowercase hyphenated `slug`.
2. Add the cover and any body images to an appropriate `public/photos/` folder.
3. Create the `blog_posts` row as `draft` and set a real `published_at` date.
4. Fill JSON fields: title, category, author, excerpt, cover path, cover alt, and
   body.
5. Build the body from typed blocks, for example:

```json
[
  { "type": "paragraph", "text": "Opening paragraph." },
  { "type": "heading", "text": "What we learned" },
  { "type": "list", "items": ["Observation one", "Observation two"] },
  {
    "type": "image",
    "src": "/photos/events/example/photo.jpg",
    "alt": "Students testing their model",
    "caption": "Optional caption"
  }
]
```

6. Confirm every text/list item is nonempty and every image is local with useful
   alt text.
7. Publish and verify archive grouping, reading time, detail blocks, metadata,
   sitemap, and newsletter eligibility. The newsletter uses only the newest blog
   published in its calendar month.

## Publish a Journal entry

1. Review the Google Form submission outside the public website.
2. Choose the final exact title and a stable safe slug.
3. Create this exact folder locally:

```text
public/journals/<exact title>/
```

4. Add one supported cover image named `main` and the full document named
   `info.pdf`.
5. Commit and deploy those files.
6. Create the Supabase row as `draft` and complete:

   - `title`;
   - `published_at` in `YYYY-MM-DD` form;
   - one of the four categories;
   - `cover_image_href` with URL-encoded title directory;
   - one- or two-sentence `short_summary`;
   - four- or five-sentence `long_summary`;
   - `pdf_href` ending in `/info.pdf`.

7. Check that the title contains no Windows-unsafe character and does not end in
   a period or space.
8. Change status to `published` only after the files and row agree exactly.
9. Verify archive search/filtering, preview dialog, PDF download, detail URL,
   related entries, sitemap, and newsletter card.

If the row is readable in Supabase but absent from the site, the application
validator is usually rejecting a summary sentence count, title/path mismatch,
unsafe slug, date, or asset filename.

## Add a real spotlight

1. Obtain and confirm permission for the portrait and story.
2. Add the photo under `public/photos/showcases/` and deploy it.
3. Create a unique `showcases.id` with `status` left at its `draft` default, and
   choose `sort_order` for the website.
4. Set `published_at` to the real public date.
5. Fill JSON fields matching `Showcase`: name, Student/Alumni group, class year,
   focus, current path, quote, contribution, photo, and optional photo position.
6. Use the real photo path—not one of the placeholder SVG paths.
7. Review the complete draft, confirm the portrait is deployed, then change
   `status` to `published`.
8. Verify the spotlight page. If it is among the newest two by publication date,
   verify it also appears in a refreshed newsletter draft.

Draft spotlight rows are unreadable through the public Supabase key and are
filtered again by the application. Do not use the service-role key to preview a
draft through the public site.

## Update leadership, sponsors, statistics, or club copy

Use the matching `site_documents` row:

- `club_info` for chapter facts, sponsors, contacts, and logo path;
- `leadership` for officer cards;
- `stats` for displayed statistics;
- `mission_pillars` for the home-page mission list;
- `future_support_areas` for the support page.

Keep objects aligned with the interfaces in `src/data/types.ts`. Leadership image
files still belong in `public/photos/officers/`.

Navigation is not in Supabase. Update `src/config/site.ts` when adding, renaming,
or reordering a site destination, then review desktop navigation, mobile menu,
footer, sitemap, and metadata.

## Update a home/about gallery

1. Add and deploy the image under `public/photos/`.
2. Add a `gallery_items` row with `collection_key` `home` or `about`.
3. Choose an unused `sort_order` and fill the `GalleryItem` JSON fields.
4. Include useful `label` and `sublabel` text. Add `alt` with a concise visual
   description whenever possible; older rows fall back to their caption, then
   label and sublabel. Add caption/aspect/dimensions when appropriate.
5. Verify thumbnail layout, alt text, lightbox opening, keyboard closing, and
   optimized `/_next/image` lightbox source.

Reordering uses the composite key `(collection_key, sort_order)`. Avoid temporary
duplicate order values when changing multiple rows.

## Replace or add photos safely

- Confirm school/district media permission for identifiable students.
- Continue avoiding identifiable children without documented permission.
- Use descriptive folder and file names where practical.
- Match filename case exactly; Windows may hide case mistakes that fail on Linux
  deployment.
- Prefer properly sized/compressed source images rather than relying only on
  runtime optimization.
- Update meaningful alt text when the image meaning changes.
- Search for every reference before removing or renaming an existing file.

Then run the repository asset pipeline:

```powershell
npm.cmd run assets:optimize
npm.cmd run assets:check
```

The policy in `config/asset-optimization.json` is deterministic. It keeps the
existing path and extension, auto-orients the pixels, removes EXIF/other embedded
metadata, limits the long edge to 2560 pixels, and applies the configured JPEG
or lossless PNG encoder. The manifest prevents repeated lossy JPEG encoding. If
an optimized file changes later, its hash becomes stale and `assets:check` asks
for one fresh optimization pass. The optimizer only replaces a non-resized file
when it saves at least three percent, so already-efficient sources are not
churned.

Use `npm.cmd run assets:report` to see current image bytes, cumulative savings,
and a read-only WebP transfer estimate. Do not create duplicate modern-format
files solely for the site: Next.js image delivery already negotiates modern
formats for `<Image>` requests.

## Change a page's UI

1. Read `PROJECT_BRIEF.md` for product and visual intent.
2. Use the repository-required `craft-ui` process.
3. Decide whether the change belongs in a Server Component or needs a narrow
   Client Component boundary.
4. Reuse global tokens and action classes before inventing one-off values.
5. Preserve focus states, semantic landmarks, labels, alt text, reduced motion,
   responsive behavior, and empty/error states.
6. If changing routing, metadata, caching, server behavior, config, or image
   optimization, read the relevant patched docs under
   `node_modules/next/dist/docs/` first.
7. Run the full verification set and inspect mobile/desktop output.

## Add a new content field

Trace it through every relevant layer:

```mermaid
flowchart LR
    Migration["New migration or JSON convention"] --> Type["TypeScript interface"]
    Type --> Row["Database row mapping"]
    Row --> Validation["Runtime validation"]
    Validation --> Summary["Optional summary/client shape"]
    Summary --> UI["Page/component rendering"]
    UI --> Tests["Unit and browser checks"]
    Tests --> Docs["Setup and maintainer docs"]
```

If a field is used for filtering, ordering, publication, joining, or RLS, prefer
an explicit database column and index. If it is display-only nested detail, JSON
may be sufficient. Make that decision before editing production data.

## Create a monthly newsletter draft

Use the complete checklist in [Newsletter system](05-newsletter-system.md). The
short form is:

```powershell
npm.cmd run newsletter:draft
```

Then review and send manually in Resend. The command creates a draft; it does
not send anything. If a matching draft already exists, the normal
command preserves every manual edit and reports that it was left unchanged.
Only use the destructive refresh after confirming that all draft edits may be
discarded:

```powershell
npm.cmd run newsletter:draft -- --force
```

The forced command still cannot modify a scheduled or sent Broadcast.

## Change a database policy

1. State exactly which role, table, action, and rows should be allowed.
2. Add a new migration that drops/replaces the named policy.
3. Keep grants and RLS policies conceptually separate: both must permit an
   action.
4. Test as `anon`, not only as an administrator.
5. Confirm drafts, internal galleries, and unapproved site-document keys remain
   unreadable.
6. Never broaden public access merely to make the application error disappear.

