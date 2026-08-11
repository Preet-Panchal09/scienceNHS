# Glossary and maintainer handoff

## Plain-language glossary

### App Router

The Next.js routing system used by this project. Folders under `src/app` map to
URL segments, while files such as `page.tsx`, `layout.tsx`, and `route.ts` have
special behavior.

### API route / Route Handler

A `route.ts` file that responds to HTTP methods such as `GET` or `POST`. It
returns data or status responses rather than a visible React page. Current
examples include newsletter operations, content-cache invalidation, and public
event calendar feeds.

### Cache / revalidation

A cache stores a previous result so the database does not need to be queried on
every request. Revalidation is when that stored result becomes eligible to be
refreshed. Public content is cached for 300 seconds.

### Canonical URL

The preferred public URL for a page, used by search engines and social metadata.
The site origin comes from `NEXT_PUBLIC_SITE_URL` or the production Vercel URL.

### Client Component

A React component beginning with `"use client"`. It can use state, effects,
event handlers, and browser APIs, but its code is shipped to the visitor's
browser. Keep the boundary narrow.

### Component

A reusable React function that returns part of the UI. Components may be entire
pages, feature sections, or small controls.

### Content Security Policy (CSP)

A browser security header describing which scripts, styles, images, connections,
and frames a page may use. The project defines it in `next.config.ts`.

### Dynamic route

A route whose folder contains a bracketed placeholder such as `[id]` or `[slug]`.
One file can render many event, blog, or Journal URLs from data.

### Environment variable

Configuration supplied outside the committed code. Public variables begin with
`NEXT_PUBLIC_`; server secrets must not. Local values live in ignored
`.env.local`; deployed values live in Vercel settings.

### Hydration

The browser process that attaches Client Component JavaScript and event handlers
to server-rendered HTML, making it interactive.

### Idempotent operation

An operation designed so retrying it does not create unwanted duplicates. The
newsletter uses idempotency for welcome email retries and stable monthly draft
identity.

### Migration

A versioned SQL file that moves the database from one known schema state to the
next. Migrations are historical records; add new ones instead of rewriting
applied files.

### Metadata

Page information such as title, description, canonical URL, and social sharing
image. Static pages export `metadata`; dynamic pages generate it from a record.

### Publishable key

A Supabase key designed to be public and restricted by RLS. It is not an
administrative secret and cannot safely replace a service-role key.

### RLS (Row Level Security)

PostgreSQL rules that decide which rows a role may read or change. Here, RLS is
what makes public Supabase credentials safe for read-only published content.

### Server Component

A React component rendered in the server environment by default. It can access
the database and server-only modules and sends less JavaScript to the browser.

### Service role

A privileged Supabase role that bypasses normal public restrictions. It must
never be exposed by this website or stored in a `NEXT_PUBLIC_` variable.

### Slug / route segment

A URL-safe identifier such as `egg-drop-26-27`. Event IDs and blog/Journal slugs
must remain stable because other pages, emails, bookmarks, and search engines can
link to them.

### Source of truth

The authoritative place to edit a fact. For example, Supabase owns event text,
Git owns event image files, and Resend owns newsletter contacts.

### TypeScript interface

A development-time contract describing expected object fields. It catches many
coding mistakes but does not automatically validate data returned by Supabase at
runtime.

### Validation

Runtime rules that reject unsafe, incomplete, or impossible content. A row can
pass TypeScript assumptions and database RLS but still be hidden by a feature
publication validator.

## How to reason about a change

Ask these questions in order:

1. Is this editorial content, a media file, code behavior, schema, or external
   service configuration?
2. Which system is the source of truth?
3. Does the change cross the server/client boundary?
4. Can it affect a public URL, publication status, privacy, or permission?
5. Which tests and browser flows demonstrate the expected behavior?
6. Which document will become stale if the change ships?

This prevents a common mistake: editing the visually closest component even
when the real owner is a Supabase row, validator, configuration file, or policy.

## Suggested change workflow

```mermaid
flowchart TD
    Understand["Read brief and relevant guide"] --> Locate["Identify source of truth"]
    Locate --> Branch["Create a focused branch"]
    Branch --> Draft["Use draft content or Preview environment"]
    Draft --> Change["Make the smallest coherent change"]
    Change --> Tests["Add/update tests and docs"]
    Tests --> Gate["Lint, typecheck, test, build"]
    Gate --> Review["Review diff and Preview"]
    Review --> Publish["Merge/deploy/publish"]
    Publish --> Smoke["Production smoke test"]
```

Keep code, tests, migrations, and documentation in the same change when they
describe one behavior. Do not mix unrelated cleanup into an urgent content or
security fix.

## Student maintainer handoff checklist

The outgoing and incoming maintainers should walk through these together:

### Access

- Git repository and branch protection;
- Vercel project, environments, domains, and logs;
- Supabase project, Table Editor, SQL/migrations, and integration status;
- Resend domain, API-key ownership, Segment, Contacts, Broadcasts, and logs;
- Journal and spotlight Google Forms plus response access;
- school-approved photo/content storage and sponsor contacts.

Never share secrets in chat, documents, screenshots, or committed files. Rotate
credentials when ownership changes or access is uncertain.

### Live walkthrough

- run the site locally from a fresh install;
- edit a draft Supabase record and observe the Preview site;
- add a sample local asset path without publishing it;
- explain why a deliberately incomplete row is hidden;
- run lint, typecheck, tests, and build;
- inspect a Vercel Preview and runtime log;
- generate a monthly newsletter draft without sending it;
- locate RLS policies and explain why the service-role key is absent;
- review the legal checklist and current “donations not open” boundary.

### Current-state record

At handoff, record outside secrets:

- production and Preview URLs;
- last applied Supabase migration filename;
- verified Resend sending domain and intended Segment name;
- current sponsor/editor approval contacts;
- known bugs and planned work;
- last successful full verification date;
- any manual dashboard changes not yet represented in Git.

## Maintaining this guide

Update this handbook when a change affects:

- route inventory or page responsibility;
- source-of-truth boundaries;
- database tables, columns, RLS, or migrations;
- required environment variables;
- publication validation rules;
- newsletter selection or Resend behavior;
- deployment or verification commands;
- legal/privacy triggers;
- recurring maintenance steps.

Use these quality rules:

- explain purpose and flow, not every line;
- link to the authoritative code/root document instead of copying large blocks;
- date claims that can become stale;
- keep commands executable from the repository root;
- describe intentional safety behavior, not only happy paths;
- remove obsolete instructions in the same change that makes them obsolete;
- verify Mermaid diagrams still match the real call direction.

## Annual review

At least once each school year:

1. confirm sponsor names, emails, leadership, school year, statistics, and forms;
2. review public photos and permissions;
3. review Terms, Privacy, Accessibility, and their effective/review dates;
4. confirm Vercel Analytics and Speed Insights are still the only analytics;
5. review Supabase public policies using an anonymous client;
6. rotate or audit access to Vercel, Supabase, Resend, Git, and Forms;
7. run the full verification and browser checks;
8. review dependencies and the patched Next.js upgrade guidance;
9. walk the monthly newsletter process through a non-sending draft;
10. update this guide's reviewed date and known-state notes.

## Final mental model

When unsure, picture the site as four connected systems:

```text
Git/Vercel     = application, assets, hosting, deployment
Supabase       = public editorial content with database security
Resend         = newsletter audience and delivery operations
Google Forms   = externally managed submission intake
```

The code in `src/lib` is the bridge between those systems and the UI. Most
maintenance problems become straightforward once you identify which side of
that bridge owns the information or rule you are changing.
