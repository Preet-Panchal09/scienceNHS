# Development and deployment

## Prerequisites

- Node.js **22.6 or newer in the 22.x line**, matching `package.json`.
- npm, using the committed `package-lock.json`.
- Access to the project's Supabase and Vercel projects for real content.
- Resend access only if you maintain newsletter delivery.
- Git fundamentals: branch, diff, commit, pull, and push.

On Windows PowerShell, execution-policy settings may block the `npm.ps1`
wrapper. Use `npm.cmd` if `npm` reports that scripts are disabled.

## First local setup

From the repository root:

```powershell
npm.cmd install
Copy-Item .env.example .env.local
```

Fill in the required public Supabase values in `.env.local`. Do not commit this
file; `.gitignore` excludes `.env*` except for `.env.example`.

Start development:

```powershell
npm.cmd run dev
```

Open `http://localhost:3000`.

The site intentionally throws a clear error when Supabase is missing or a query
fails. A mostly empty site is not considered a valid fallback.

## Environment variables

### Core website

| Variable | Visibility | Required | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Production and newsletter work | Canonical origin without a trailing slash |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Yes | Supabase project API URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public | Yes | RLS-limited public database key |
| `NEXT_PUBLIC_JOURNAL_SUBMISSION_URL` | Public | Optional override | Approved Journal Google Form |
| `NEXT_PUBLIC_SHOWCASE_NOMINATION_URL` | Public | Optional override | Approved spotlight nomination Google Form |

The two Form URLs have safe built-in defaults. Configuration is accepted only
when it is HTTPS and hosted on `forms.gle` or `docs.google.com`.

### Newsletter server settings

| Variable | Visibility | Required | Purpose |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Secret | For newsletter features | Full-access Resend API key |
| `RESEND_NEWSLETTER_SEGMENT_ID` | Secret/operational | For newsletter features | Target marketing Segment |
| `NEWSLETTER_FROM` | Server-only | For newsletter features | Verified sender name and address |
| `NEWSLETTER_CONFIRMATION_SECRET` | Secret | For newsletter signup | At least 32 random bytes used to sign expiring confirmation links |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret | For newsletter signup and the content desk | Server-only key for locked-down newsletter RPCs and content-desk writes |
| `NEWSLETTER_DRAFT_SECRET` | Secret | For draft command | Protects the draft endpoint |
| `CRON_SECRET` | Secret | Fallback only | Accepted if the dedicated draft secret is absent |

### Content desk

| Variable | Visibility | Required | Purpose |
| --- | --- | --- | --- |
| `ADMIN_DASHBOARD_PATH` | Secret | To open the desk | Unlisted URL segment, 20–80 lowercase letters, numbers, or hyphens |
| `ADMIN_PASSWORD` | Secret | To open the desk | Password editors type. Compared with scrypt, not stored as a hash in the env var |
| `ADMIN_SESSION_SECRET` | Secret | To open the desk | At least 32 random characters. Signs the HTTP-only session cookie |

The desk is `https://<site>/<ADMIN_DASHBOARD_PATH>`. It is omitted from
navigation, the sitemap, and `robots.txt`, and its responses are `noindex`.
Setup steps are in `SUPABASE_SETUP.md`.

Despite the `NEXT_PUBLIC_` name, public Supabase values are safe only because
RLS prevents writes and limits reads. Never add a Supabase service-role key to a
public variable.

## Normal commands

| Command | What it proves |
| --- | --- |
| `npm.cmd run dev` | Starts the development server |
| `npm.cmd run lint` | Checks Next.js, React, TypeScript, and project lint rules |
| `npm.cmd run typecheck` | Checks TypeScript without generating files |
| `npm.cmd test` | Runs all listed `node:test` unit tests |
| `npm.cmd run build` | Performs the production Next.js build and route generation |
| `npm.cmd run start` | Serves an already-built production app |
| `npm.cmd run newsletter:draft` | Requests an editable monthly Resend draft; never sends it |

The test suite uses Node's built-in test runner and TypeScript type stripping, so
there is no Jest or Vitest configuration.

## Configuration files

### `next.config.ts`

The Next.js config:

- disables the identifying `X-Powered-By` header;
- enables React strict mode;
- permits image quality 85;
- installs security headers on every path;
- allows development websocket/HTTP connections while keeping production
  Content Security Policy stricter.

The project does not enable `cacheComponents`, so its `unstable_cache` usage
follows the patched Next.js “previous model” caching documentation.

### `tsconfig.json`

TypeScript runs in strict, no-emit mode with bundler module resolution. The
`@/*` alias points to `src/*`, allowing imports such as `@/lib/content`.
Explicit `.ts` extension imports are allowed for modules shared with Node's
type-stripping test/command environment.

### `components.json`

This is shadcn-compatible component metadata. It declares React Server
Components, Tailwind 4 CSS location, Lucide icons, and project aliases. It does
not mean the entire UI is generated from shadcn components.

## Supabase deployment

Migrations are the durable database history. Apply them in filename order to a
new project. For an established project, add and apply only new migrations.

The configured Supabase GitHub integration is expected to deploy tracked schema
changes. After deployment, verify:

1. the new migration appears in the target environment;
2. existing rows were backfilled as intended;
3. RLS is enabled on public tables;
4. anonymous reads return only intended published/approved rows;
5. anonymous writes fail;
6. the Preview site loads and hides incomplete content;
7. Production content refreshes within roughly five minutes.

Do not manually patch Production and forget to add the matching migration. That
creates schema drift that future maintainers cannot reproduce.

## Vercel deployment lifecycle

The intended lifecycle is:

```mermaid
flowchart LR
    Branch["Feature branch"] --> Checks["Lint, typecheck, tests, build"]
    Checks --> Push["Push to Git hosting"]
    Push --> Preview["Vercel Preview deployment"]
    Preview --> Review["Content, mobile, desktop, logs"]
    Review --> Merge["Merge approved change"]
    Merge --> Production["Vercel Production deployment"]
    Production --> Smoke["Production smoke check"]
```

Configure public Supabase/Form values for Production, Preview, and Development
as appropriate. Configure newsletter secrets only in environments where real
Resend behavior is intended. A Preview deployment with production newsletter
credentials can send real confirmation emails, add contacts after confirmation,
or create drafts, so treat those values carefully.

Vercel Analytics and Speed Insights are rendered only when the `VERCEL`
environment variable exists. Local development therefore does not make those
requests.

## Production checklist

Before merging or promoting a meaningful change:

1. Read the diff and confirm it contains no `.env.local`, API keys, personal
   data, generated `.next` output, or unrelated changes.
2. Run lint, typecheck, tests, and build.
3. Check the relevant pages at mobile and desktop sizes.
4. Test keyboard interaction and reduced-motion behavior for UI changes.
5. Confirm images/PDFs load from their exact case-sensitive deployed paths.
6. Confirm draft records stay hidden and published records appear.
7. Check the browser console and Vercel runtime logs.
8. Review `LEGAL_REVIEW_CHECKLIST.md` when the change affects data, photos,
   forms, analytics, registration, donations, accessibility, or external tools.
9. After Production deploys, repeat the main user action as a smoke test.

## Specialized browser checks

With a server running, the Playwright scripts accept an output folder and base
URL. For example:

```powershell
node scripts/interaction-verify.mjs tmp/interaction http://localhost:3000
node scripts/legal-verify.mjs tmp/legal http://localhost:3000
node scripts/performance-audit.mjs tmp/performance local http://localhost:3000
```

They produce JSON reports and screenshots in the requested output folder. They
are broader checks than unit tests and may need adjustment when intentional UI
copy, route markers, or test event IDs change.
