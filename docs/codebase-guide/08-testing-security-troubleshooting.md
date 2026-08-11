# Testing, security, and troubleshooting

## Verification strategy

No single check proves the site works. Use four layers:

| Layer | Finds |
| --- | --- |
| Lint | React/Next.js mistakes, unsafe patterns, and style-rule violations |
| Type checking | Wrong fields, props, imports, and return shapes |
| Unit tests | Publication rules, date behavior, newsletter selection/rendering, Resend calls, rate limits, command behavior |
| Production build | Patched Next.js routing, metadata, server/client boundaries, static generation, bundling |
| Browser checks | Real navigation, dialogs, galleries, overflow, console errors, screenshots, and performance observations |

Run the normal gate:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run assets:check
npm.cmd run build
```

## What the unit tests protect

### Events

- supported month parsing and impossible-date rejection;
- September-based school years;
- hiding drafts and incomplete/unsafe events;
- next-event selection independent of data order;
- the coming-soon placeholder's safe link.

### Blogs

- invalid publication dates and unsafe public paths;
- removal of full body content from client summaries.

### Journal

- required summaries, paths, title rules, and assets;
- newest-first sorting and incomplete-row hiding;
- stable links and exact-title directories;
- public summary shape.

### Spotlights

- hiding placeholder profiles;
- showing real added profiles;
- strict publication dates;
- newest-two selection for newsletters.

### Newsletter and Resend

- monthly blog/event/spotlight/Journal selection;
- HTML escaping and editable topic markers;
- visual cards and missing-section omission;
- verified sending-domain enforcement;
- signed confirmation-token tamper and expiry protection;
- atomic single-use replay and concurrent-confirmation protection;
- terminal behavior after ambiguous contact or welcome-email failures;
- explicit new and returning contact activation behavior;
- double-opt-in confirmation and welcome email idempotency;
- draft refresh, non-draft protection, and draft-only creation;
- authenticated manual command behavior and errors.

### Rate limiting

- fixed-window allowance, rejection, retry timing, and reset.

## When to add a test

Add or update tests whenever you change:

- a publication requirement;
- date, order, or selection logic;
- a summary shape passed to the browser;
- a Resend request method, endpoint, body, or idempotency rule;
- newsletter content or omission behavior;
- error/status behavior expected by a command or client.

Pure layout changes may not need unit tests, but they need browser and
accessibility verification.

## Security boundaries

### Database

- Public Supabase credentials are limited by RLS.
- Public roles receive select-only grants on content tables.
- Event/blog/Journal policies restrict reads to published rows.
- Gallery policy restricts reads to public collections and published events.
- Site-document policy uses an explicit key allowlist.
- An internal `rls_auto_enable()` helper has public execution revoked if present.

### Server/client code

- Database modules import `server-only`.
- Server secrets have no `NEXT_PUBLIC_` prefix.
- Client Components receive serializable prepared props instead of database
  clients or secrets.
- Environment configuration fails explicitly rather than silently exposing a
  broader fallback.

### Newsletter APIs

- Signup validates origin, content type, stream size, honeypot, email, and rate
  limit.
- Initial signup sends an expiring signed confirmation link and never changes a
  Contact; contact activation requires a valid POST from the confirmation page.
- Supabase stores only confirmation-token fingerprints and atomically consumes
  each token once before Resend work; replay and concurrent losers cannot
  reactivate a contact.
- Draft generation requires a Bearer secret checked through fixed-size digests
  and constant-time comparison.
- Both routes use no-store responses.
- Sender domain and canonical site origin are checked before real Resend work.
- All rendered newsletter content is HTML-escaped.
- The draft workflow never sends or modifies a non-draft Broadcast.

### HTTP headers

`next.config.ts` applies:

- Content Security Policy;
- Cross-Origin-Opener-Policy;
- Cross-Origin-Resource-Policy;
- X-Content-Type-Options;
- X-Frame-Options plus CSP `frame-ancestors` denying all embedding;
- Referrer-Policy;
- Permissions-Policy disabling unused sensors, capture, media, payment, and USB
  capabilities while retaining same-origin fullscreen;
- HSTS in production, including subdomains.

The CSP blocks inline event-handler attributes, plugins, base-URL rewriting,
frames, and cross-origin content by default. It retains inline scripts and styles
because static Next.js output contains framework hydration, JSON-LD, and React
style attributes. Removing those exceptions requires request-time nonces, which
would make affected routes dynamic and must be evaluated together with Cache
Components. `unsafe-eval` is development-only. After changing this policy, run
the security-header tests and production build, then check deployed browser
console CSP reports before enforcing a stricter nonce policy.

## Privacy and legal triggers

Stop and review `LEGAL_REVIEW_CHECKLIST.md` before:

- adding analytics, pixels, ads, social embeds, or nonessential cookies;
- adding event registration or collecting student/child information;
- accepting uploads or submissions directly into this app;
- enabling donations or any payment processor;
- publishing uncertain student/child photos;
- changing privacy, terms, or accessibility contact information.

The repository's policies are not legal approval. School/district review and,
where appropriate, qualified legal advice are separate requirements.

## Troubleshooting table

| Symptom | Likely cause | What to check |
| --- | --- | --- |
| Every page reports a content-service problem | Missing/incorrect Supabase environment variables or project outage | `.env.local`, Vercel environment scope, Supabase status, runtime logs |
| One content type fails | Query/schema mismatch or missing migration | Vercel error text, latest migration state, selected columns in `content.ts` |
| Published row is absent | Runtime publication validator rejected it | Status, slug/ID, date, required text, local paths, Journal sentence/path rules |
| Supabase edit is not visible yet | Five-minute `unstable_cache` value is still fresh | Wait about five minutes or verify in a fresh deployment |
| Image works locally but fails in deployment | Filename case mismatch, missing commit, wrong URL encoding, or invalid path | `public/` file, Git status, exact case, forward slashes, encoded spaces |
| Asset check reports an oversized or changed image | The file is new or no longer matches its optimized manifest hash | Run `npm.cmd run assets:optimize`, review the reported size change, then run the check again |
| Event gallery is empty | Collection keys differ or event is not published | `events.gallery_collection`, gallery `collection_key`, RLS visibility |
| Journal row will not publish | Database constraint or application rules | Required columns, title characters, exact folder, `main.*`, `info.pdf`, summaries |
| Placeholder spotlights remain hidden | They still use known placeholder SVG paths | Add permitted real portrait and update `data.photo` |
| Signup returns 403 | Cross-site or mismatched origin | Browser origin, proxy headers, request source |
| Signup returns 413/415 | Body too large or wrong content type | Send small JSON with `application/json` |
| Signup returns 429 | Too many attempts for the hashed address | Wait for `Retry-After`; inspect proxy IP headers if unexpected |
| Signup returns 503 | Missing Resend/confirmation settings, weak confirmation secret, wrong sender domain/origin, or Resend error | Vercel variables, Resend domain/API key/Segment, server logs |
| No confirmation email | Confirmation send failed or inbox filtered it | Runtime logs, Resend email log, API access level, spam folder |
| Confirmation link is invalid | Link expired, changed, already used, or the signing secret rotated | Submit the signup form again; verify the confirmation migration and `NEWSLETTER_CONFIRMATION_SECRET` in Production |
| Confirmation returns 503 after submit | Supabase claim failed or Resend activation was uncertain | Check runtime/Resend logs; submit and confirm a fresh signup rather than replaying the old link |
| No welcome email after confirmation | Contact activation succeeded but welcome send failed or inbox filtered it | Runtime logs, Resend contact/email logs, spam folder |
| Draft command says secret/site URL missing | `.env.local` lacks local command settings | `NEXT_PUBLIC_SITE_URL`, `NEWSLETTER_DRAFT_SECRET` |
| Draft endpoint returns 401 | Local and deployed secrets differ | Vercel Production value and `.env.local`; avoid whitespace |
| Draft endpoint returns 503 | Newsletter production configuration invalid | Full-access API key, Segment, sender subdomain, exact production origin |
| Draft command does not update a Broadcast | Matching Broadcast is no longer `draft` | Resend status; this is an intentional safety behavior |
| Newsletter section is absent | No valid source record matches selection rules | Current-month blog, event dates, real dated spotlights, valid Journal entry |
| `npm` is blocked in PowerShell | PowerShell execution policy blocked `npm.ps1` | Use `npm.cmd` |
| Build fails after routing/config work | Patched Next.js convention differs | Read the relevant bundled guide in `node_modules/next/dist/docs/` |
| Browser verification cannot find an element | Intentional copy/route change made script marker stale, or page really regressed | Open screenshot/report, update script only after manual confirmation |

## A disciplined debugging order

When a feature breaks, move from the boundary inward:

1. Reproduce the exact URL/action and record its status/message.
2. Check the browser console and network request.
3. Check Vercel runtime/build logs.
4. Confirm environment scope and external-service status.
5. Confirm database row and RLS visibility.
6. Run the relevant helper test or create a small failing test.
7. Trace from route to loader to validator to renderer.
8. Fix the narrowest responsible layer.
9. Run the full gate and repeat the user action.

Avoid “fixes” that bypass validation, use a service-role key, expose a secret,
or broadly relax RLS. Those remove the symptom by weakening the system.

## Incident notes worth recording

For a production issue, leave a short durable record in the relevant issue or
change description containing:

- user-visible symptom and first known time;
- affected routes/environments;
- root cause;
- exact fix;
- verification performed;
- follow-up test, monitoring, migration, or documentation change.

This is especially important for environment or database drift that cannot be
understood from a code diff alone.
