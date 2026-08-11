# Architecture and data flow

## The main idea

The codebase is organized as a small set of layers. A route file decides which
content a page needs. The content layer reads Supabase and caches the result.
Feature helpers validate, filter, sort, and reduce that content. React components
render the result. Interactive parts are isolated in Client Components.

```mermaid
flowchart TD
    Route["Route: src/app/**/page.tsx"]
    Content["Content access: src/lib/content.ts"]
    Database["Supabase tables and RLS"]
    Logic["Feature logic: events/blogs/journal/showcases"]
    Types["Shared contracts: src/data/types.ts"]
    ServerUI["Server-rendered UI"]
    ClientUI["Small interactive Client Components"]
    Browser["Visitor's browser"]

    Route --> Content
    Content --> Database
    Content --> Logic
    Logic --> Types
    Content --> Types
    Route --> ServerUI
    Route --> ClientUI
    ServerUI --> Browser
    ClientUI --> Browser
```

This separation matters because it makes ordinary changes predictable:

- Supabase changes content without changing components.
- Feature helpers keep bad or incomplete content off the public site.
- Server Components keep database access and most rendering off the browser.
- Client Components add only the JavaScript needed for filters, menus, dialogs,
  carousels, and forms.

## A normal page request

The Events page is a representative example:

```mermaid
sequenceDiagram
    participant B as Browser
    participant P as events/page.tsx
    participant C as content.ts
    participant S as Supabase
    participant V as events.ts validation
    participant I as events-client.tsx

    B->>P: Request /events
    par Load shared club information
        P->>C: loadClubInfo()
        C->>S: Read site_documents.club_info
    and Load events
        P->>C: loadPublishedEvents()
        C->>S: Read events and event galleries
        C->>V: Filter with getPublishedEvents()
    end
    C-->>P: Validated content (cached for 5 minutes)
    P->>V: Convert Event objects to EventSummary objects
    P->>I: Pass summaries and Indiana date as props
    I-->>B: Hydrate school-year filters and cards
```

Important details:

- `src/app/events/page.tsx` is a Server Component because it does not begin with
  `"use client"`.
- It can call the server-only content layer directly.
- It passes `EventSummary[]`, not complete `Event[]`, to the Client Component.
  This reduces the browser payload and prevents unused detail fields from being
  shipped.
- The current date is calculated on the server in
  `America/Indiana/Indianapolis`, which avoids a visitor's timezone changing
  whether an event appears under Upcoming or Past.

## Server Components and Client Components

Under this project's patched Next.js build, files in `src/app` are Server
Components by default. A file becomes a Client Component boundary when it begins
with `"use client"`.

Use a Server Component for:

- Supabase access;
- environment variables and secrets;
- loading and preparing content;
- metadata and static route generation;
- mostly static page markup.

Use a Client Component for:

- `useState`, `useEffect`, or event handlers;
- browser APIs such as `window`, `localStorage`, or `IntersectionObserver`;
- filters, searches, menus, dialogs, carousels, and form submission.

Current Client Component boundaries include:

- `events-client.tsx`, `blogs-client.tsx`, and `journal-client.tsx`;
- `nav.tsx` and `newsletter-signup.tsx`;
- gallery/carousel/lightbox components;
- `scroll-reveal.tsx`;
- route and global error boundaries.

The boundary is transitive: modules imported by a Client Component join the
client bundle. Do not import `src/lib/content.ts` or
`src/lib/supabase/server.ts` from a Client Component. Both are explicitly marked
with `server-only` to make accidental imports fail during the build.

## Routing model

Next.js uses folders and special filenames to define URLs:

- `page.tsx` exposes a page at its folder's URL.
- `layout.tsx` wraps pages beneath it.
- `[id]` and `[slug]` folders are dynamic URL segments.
- `route.ts` exposes an HTTP endpoint rather than a visible page.
- `error.tsx`, `global-error.tsx`, and `not-found.tsx` provide failure UI.
- `sitemap.ts` and `robots.ts` generate SEO files.

Dynamic event, blog, and Journal pages use two related functions:

1. `generateMetadata()` loads one record and builds its title, description,
   canonical URL, and social preview data.
2. The page component loads the record and calls `notFound()` if it is absent or
   fails publication validation.

These routes intentionally do not enumerate Supabase records during the build.
They resolve external content at request time, then reuse the tagged content
cache described below.

In this patched Next.js version, dynamic `params` is a promise and must be
awaited. Follow the bundled documentation in `node_modules/next/dist/docs/`
before changing routing, metadata, caching, server actions, middleware, config,
or image optimization.

## Content caching

This project enables Next.js Cache Components. Public loaders first cross a
request-time `connection()` boundary so builds never depend on live Supabase
data or credentials. Their internal readers use `"use cache"`, `cacheLife`, and
`cacheTag` in `src/lib/content.ts`.

Every content cache has:

- one or more precise collection or document tags;
- a five-minute cache lifetime;
- protected on-demand invalidation through `/api/content/revalidate`.

```mermaid
flowchart LR
    Page["Page asks for content"] --> Cache{"Fresh cached value?"}
    Cache -->|Yes| Result["Return cached content"]
    Cache -->|No| Query["Query Supabase"]
    Query --> Store["Store result for 300 seconds"]
    Store --> Result
```

Consequences for maintainers:

- Supabase edits appear immediately when the configured webhook successfully
  invalidates their tags; otherwise the five-minute lifetime is the fallback.
- Local development pages render on demand, so caching behavior is less visible.
- A new deployment starts with a fresh deployment-scoped cache.
- The revalidation endpoint requires its server-only bearer secret and accepts
  only supported Supabase table/document payloads.
- A Supabase failure is not replaced with stale hardcoded data. It becomes an
  explicit error and the route-level error UI can explain that the content
  service may be unavailable.

## Shared page shell

`src/app/layout.tsx` supplies the required `<html>` and `<body>` elements and
configures:

- the Poppins display font;
- site-wide metadata and social preview defaults;
- the global stylesheet;
- scroll-reveal behavior;
- the delayed newsletter invitation;
- Vercel Analytics and Speed Insights only when running on Vercel.

Navigation and footer are not in the root layout. Pages render them explicitly
because both need loaded `clubInfo`. `Footer` loads that content itself, while
pages load it for `Nav` and their own content. The cache prevents these repeated
calls from turning into repeated database queries across normal requests.

## Failure paths

There are three distinct failure experiences:

- A missing dynamic record calls `notFound()` and shows `not-found.tsx`.
- A route rendering failure is handled by `error.tsx`, which can retry through
  its `reset` callback.
- A root-layout-level failure is handled by `global-error.tsx`, which includes
  its own `<html>` and `<body>` because the normal root layout may not exist.

API endpoints return JSON or plain-text errors with explicit HTTP status codes.
Newsletter endpoints set `Cache-Control: private, no-store` so personal or
operational responses are never stored as public cache entries.
