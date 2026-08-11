# Science NHS codebase guide

This folder is the maintainer handbook for the Center Grove Science National
Honor Society website. It explains what the major parts do, how information
moves through the system, and how to make common changes without needing deep
Next.js or database experience.

The guide describes the current working files as reviewed on **August 10,
2026**. The repository was at commit `f432c4f`, with additional uncommitted
newsletter work present. Whenever the code and this guide disagree, the code is
the final authority; update the guide after confirming the new behavior.

## Where to start

If you need to make a routine content update, use this path:

1. Read [The system in one page](#the-system-in-one-page).
2. Open [Maintenance recipes](07-maintenance-recipes.md).
3. Use [Testing, security, and troubleshooting](08-testing-security-troubleshooting.md)
   before publishing.

If you are taking ownership of the project, read the documents in order:

1. [Architecture and data flow](01-architecture-and-data-flow.md)
2. [Project map](02-project-map.md)
3. [Content, Supabase, and validation](03-content-supabase-and-validation.md)
4. [Routes and features](04-routes-and-features.md)
5. [Newsletter system](05-newsletter-system.md)
6. [Development and deployment](06-development-and-deployment.md)
7. [Maintenance recipes](07-maintenance-recipes.md)
8. [Testing, security, and troubleshooting](08-testing-security-troubleshooting.md)
9. [Glossary and maintainer handoff](09-glossary-and-handoff.md)

## The system in one page

This is a Next.js 16 App Router website written in TypeScript and React. Most
pages are rendered on the server. They read public editorial content from
Supabase, validate it, and pass only the data needed for interaction into small
Client Components.

Static images and Journal PDFs live in the repository under `public/`.
Supabase stores editable text, dates, publishing status, ordering, and the paths
to those files. Resend stores newsletter contacts, sends welcome emails, and
holds editable monthly Broadcast drafts. Vercel hosts the website and supplies
analytics and performance reporting. Google Forms collects Journal submissions
and spotlight nominations outside the website.

```mermaid
flowchart LR
    Visitor["Website visitor"] --> Vercel["Next.js app on Vercel"]
    Vercel --> Supabase["Supabase public content"]
    Vercel --> Assets["Versioned files in public/"]
    Visitor --> Forms["Google Forms submissions"]
    Visitor --> Signup["Newsletter signup API"]
    Signup --> Resend["Resend contacts and email"]
    Maintainer["Student maintainer"] --> Supabase
    Maintainer --> Repo["Git repository"]
    Repo --> Vercel
    Maintainer --> Draft["Manual newsletter command"]
    Draft --> Vercel
    Vercel --> Resend
```

## Five rules that prevent most mistakes

1. **Know the source of truth.** Edit Supabase for editorial content, but edit
   the repository for image/PDF files, code, types, validation, navigation, and
   styling.
2. **Publish through status fields.** Create events, blogs, and Journal entries
   as `draft`; change them to `published` only after every required field and
   asset is ready.
3. **Keep public identifiers stable.** Event `id` and blog/Journal `slug` values
   become URLs. Changing them breaks existing links.
4. **Never put secrets in client code or commits.** Values such as
   `RESEND_API_KEY` and `NEWSLETTER_DRAFT_SECRET` belong in `.env.local` and
   Vercel environment settings.
5. **Verify before deployment.** Run lint, type checking, tests, and a production
   build. Review legal/privacy requirements when adding forms, analytics,
   registration, payments, or personal-data collection.

## Source-of-truth table

| Concern | Source of truth | Important locations |
| --- | --- | --- |
| Public page content | Supabase | `src/lib/content.ts`, `SUPABASE_SETUP.md` |
| Events and event gallery metadata | Supabase | `events`, `gallery_items` tables |
| Blogs | Supabase | `blog_posts` table |
| Journal entries | Supabase plus repository assets | `journal_entries`, `public/journals/` |
| Spotlights | Supabase plus repository photos | `showcases`, `public/photos/showcases/` |
| Club information and leadership | Supabase | `site_documents` table |
| Photos and PDFs | Git repository | `public/photos/`, `public/journals/` |
| Routes and UI | Git repository | `src/app/`, `src/components/` |
| Validation and transformations | Git repository | `src/lib/`, `src/data/types.ts` |
| Newsletter contacts and Broadcasts | Resend | newsletter API routes and `src/lib/resend-marketing.ts` |
| Hosting and environment variables | Vercel | Vercel project settings |
| Database schema and access policies | Git migrations applied to Supabase | `supabase/migrations/` |

## Existing project documents

This handbook complements rather than replaces the root documents:

- [`README.md`](../../README.md) is the short setup and command reference.
- [`PROJECT_BRIEF.md`](../../PROJECT_BRIEF.md) defines the audience, message,
  design intent, privacy stance, and product direction.
- [`SUPABASE_SETUP.md`](../../SUPABASE_SETUP.md) is the authoritative content
  database setup and editorial workflow reference.
- [`LEGAL_REVIEW_CHECKLIST.md`](../../LEGAL_REVIEW_CHECKLIST.md) is the required
  review list for policies, photos, forms, analytics, and future donations.
- [`AGENTS.md`](../../AGENTS.md) contains special instructions for coding agents,
  including the patched Next.js documentation rule.

## What this project intentionally does not do

- It does not accept donations or payment information yet.
- It does not store newsletter subscribers in Supabase.
- It does not provide a custom editor/admin dashboard.
- It does not publish draft events, blogs, or Journal entries.
- It does not automatically send the monthly newsletter; it creates an editable
  Resend draft for a person to review and send.
- It does not use a service-role Supabase key in the public website.