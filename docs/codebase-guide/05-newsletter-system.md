# Newsletter system

The newsletter is two related workflows built on Resend:

1. visitors request and explicitly confirm mailing-list membership;
2. a maintainer manually generates an editable monthly Broadcast draft and may
   explicitly force a full replacement when needed.

Resend—not Supabase—is the source of truth for contacts, segments,
unsubscriptions, emails, and Broadcast status.

## Signup flow

```mermaid
sequenceDiagram
    participant V as Visitor
    participant F as NewsletterSignup
    participant A as /api/newsletter/subscribe
    participant S as Supabase protections
    participant E as Resend Email
    participant C as Resend Contacts

    V->>F: Submit email
    F->>A: POST JSON (10-second browser timeout)
    A->>A: Check origin, content type, body size, honeypot, email
    A->>S: Consume keyed identity + email allowances
    S-->>A: Allowed or retry time
    A->>A: Check Resend config, sender domain, canonical origin
    A->>A: Create signed 24-hour token
    A->>S: Register token fingerprint and expiry
    A->>E: Send idempotent confirmation email
    A-->>F: No-store success JSON
    F-->>V: Check-inbox message
    V->>A: Open confirmation page, then submit confirmation
    A->>A: Verify signature, purpose, and expiry
    A->>S: Atomically consume token once
    A->>C: Create or explicitly reactivate contact
    C-->>A: Contact belongs to newsletter segment
    A->>E: Send idempotent welcome email
```

### Request defenses

The signup route protects a public form with several inexpensive layers:

- rejects explicitly cross-site requests and mismatched `Origin` values;
- accepts only `application/json`;
- limits declared and streamed request bodies to 1,024 bytes;
- uses a hidden `website` honeypot field and returns a harmless success message
  to bots that fill it;
- normalizes email to lowercase and checks length/basic shape;
- accepts identity only from Vercel's overwritten forwarding header or an
  explicitly configured trusted self-hosted proxy;
- stores keyed hashes rather than raw identity/email values;
- permits ten identity attempts and three normalized-email attempts per
  ten-minute fixed window;
- returns private, no-store responses.

The limiter is an atomic Supabase RPC shared by every serverless instance. It
fails closed when trusted identity or storage is unavailable. Expired keyed
counter rows are removed inline and by the daily privacy-cleanup job.

### Consent and Resend contact behavior

The initial public signup never looks up, creates, or changes a Resend Contact.
It sends a unique, authenticated and encrypted confirmation link that expires
after 24 hours.
Opening the link only renders a confirmation page; a POST from the button is
required so automated email link scanners cannot subscribe the address.

Before the confirmation email is sent, the server stores only a SHA-256 token
fingerprint and its expiry in Supabase. The confirmation POST atomically changes
that record from pending to consumed. Concurrent submissions have one winner;
replays receive the same generic response as invalid links and cannot reach
Resend. No raw token or email address is stored in the registry.

After a valid, newly consumed explicit confirmation,
`activateNewsletterContactAfterConfirmation()` looks up the email:

- if absent, it creates an active contact directly in the configured Segment;
- if present, it reactivates the contact and adds it back to the Segment.

This is double opt-in. Returning contacts, including unsubscribed contacts, are
reactivated only after another valid confirmation. Both confirmation and welcome
sends use hash-derived idempotency keys; the confirmation token includes a random
nonce so a later request can still receive a fresh link. A Resend activation
failure leaves the token consumed because the remote mutation may have partially
succeeded; the visitor must request and confirm a fresh link. Welcome-email
failure does not reopen activation consent.

## Monthly draft flow

```mermaid
sequenceDiagram
    participant M as Maintainer
    participant S as create-newsletter-draft.ts
    participant A as /api/newsletter/draft
    participant D as Supabase content loaders
    participant B as Newsletter builder
    participant R as Resend Broadcasts

    M->>S: npm run newsletter:draft
    S->>S: Load .env.local
    S->>A: Authenticated POST to deployed site
    A->>A: Constant-time Bearer token check
    A->>D: Load blogs, events, spotlights, Journal, club info
    D-->>A: Validated five-minute-cached content
    A->>B: Build issue and render HTML/text
    B->>R: Find same monthly name + Segment
    alt No matching Broadcast
        R-->>B: Create draft
    else Matching status is draft
        R-->>B: Preserve existing draft by default
        Note over M,R: --force explicitly replaces all editable fields
    else Matching Broadcast is scheduled/sent/other
        R-->>B: Leave unchanged
    end
    A-->>S: created/updated/status result
    S-->>M: Human-readable result
```

The local script does not build the email itself. It calls the deployed site's
protected endpoint so the endpoint can use deployed Supabase and Resend settings.
`NEXT_PUBLIC_SITE_URL` and `NEWSLETTER_DRAFT_SECRET` in `.env.local` tell the
script where and how to call it.

The endpoint accepts `NEWSLETTER_DRAFT_SECRET`, with `CRON_SECRET` retained as a
fallback. It hashes both the supplied authorization value and expected Bearer
value before `timingSafeEqual`, avoiding simple secret-comparison timing leaks.

## Issue content selection

`buildNewsletterIssue()` chooses content for the current UTC calendar month:

- the newest blog whose publication month equals the issue month;
- the nearest event on or after the issue day;
- the most recent event before the issue day;
- the two newest real spotlights by `published_at`;
- the newest valid Journal entry.

The monthly topic title and paragraph are obvious placeholders. Missing content
sections are omitted rather than filled with invented material.

This is different from the website's display rules in two useful ways:

- the website can show many ordered spotlight cards, while the newsletter chooses
  two by publication date;
- the blog archive spans school years, while the newsletter chooses only a blog
  published in the current calendar month.

## Email rendering

`src/lib/newsletter.ts` creates both responsive HTML and plain text. It uses
table-based layout and inline styles for broad email-client compatibility.

The renderer:

- converts local paths to absolute production URLs;
- HTML-escapes all content and URLs before interpolation;
- gives images meaningful alt text;
- adds event, spotlight, blog, and Journal visual cards;
- includes a hidden preheader;
- marks the topic area with editable HTML comments;
- includes Resend's unsubscribe placeholder in both formats;
- omits entire sections when source content is missing.

Do not replace the unsubscribe token with a hardcoded URL. Resend substitutes
`{{{RESEND_UNSUBSCRIBE_URL}}}` for the correct recipient-specific link.

## Draft identity and safety

The Broadcast name is stable for a calendar month:

```text
Center Grove Science NHS newsletter · YYYY-MM
```

The Segment ID is also part of the lookup. This makes draft generation
idempotent for a month and audience:

- no existing match: create a draft;
- existing `draft`: leave it untouched so manual sender, subject, HTML, and
  plain-text edits survive;
- existing `draft` plus an explicit `--force`: replace every editable field
  with the newly generated website content;
- scheduled, sent, or another non-draft status: never change it, even with
  `--force`.

The endpoint never invokes a send or schedule operation. A person must open
Resend, replace the monthly topic placeholders, review all content and links,
send a test, and then schedule or send.

## Required configuration

| Variable | Where | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Vercel | Full-access Resend API key for Contacts, Email, and Broadcast operations |
| `RESEND_NEWSLETTER_SEGMENT_ID` | Vercel | Audience Segment for signups and monthly Broadcasts |
| `NEWSLETTER_FROM` | Vercel | Verified sender; must use `news.centergrovesciencenhs.org` |
| `NEWSLETTER_CONFIRMATION_SECRET` | Vercel | Random value of at least 32 bytes that signs 24-hour opt-in links |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel | Server-only access to the rate-limit and single-use confirmation RPCs, also used by the content desk |
| `NEWSLETTER_DRAFT_SECRET` | Vercel and local `.env.local` | Bearer secret protecting draft creation |
| `NEXT_PUBLIC_SITE_URL` | Vercel and local `.env.local` | Must be the canonical production origin for delivery and manual command |

Production expectations are hardcoded intentionally:

- canonical origin: `https://www.centergrovesciencenhs.org`;
- sending domain: `news.centergrovesciencenhs.org`.

Signup and draft creation fail safely with a service error when these do not
match. This prevents real emails from silently linking to a preview or localhost.

## Monthly operating checklist

1. Confirm the intended event, blog, spotlight, and Journal records are published
   and visible on the production website.
2. Wait for the five-minute content cache if you just changed Supabase.
3. Run `npm run newsletter:draft` from the repository root.
4. Read the terminal result: created, deliberately force-updated, or left
   unchanged.
5. Open the monthly Broadcast in Resend.
6. Replace both topic placeholders.
7. Check every included image, title, date, summary, and link.
8. Review mobile and desktop previews plus the plain-text version.
9. Send a test to an internal address.
10. Only then schedule or send in Resend.

Running the normal command again while the Broadcast remains a draft preserves
all manual edits. If the generated content really must replace the full draft,
run `npm run newsletter:draft -- --force` and then repeat every review step.
This is destructive to manual sender, subject, HTML, and plain-text edits. Once
scheduled or sent, neither form of the command alters the Broadcast.
