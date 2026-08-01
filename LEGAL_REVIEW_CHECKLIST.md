# Legal and privacy launch checklist

The public policies in `src/app/legal` describe the site as it exists on July 29,
2026. They reduce ambiguity, but they are not a substitute for approval by Center
Grove Community School Corporation or advice from an Indiana attorney.

## Review before publishing these policies

- Ask the faculty advisor or a district administrator to confirm how the chapter
  website should describe its relationship to Center Grove High School and the
  school corporation.
- Confirm that the advisor email is the correct contact for privacy, photo,
  copyright, and accessibility requests.
- Confirm that each identifiable student photo may be published under the
  district's current media-release process. Remove or replace any photo whose
  permission cannot be confirmed. Continue avoiding identifiable younger
  children unless the district has documented permission.
- Confirm that Vercel Web Analytics and Speed Insights remain the only analytics
  tools. Update the privacy notice before adding advertising, pixels, embedded
  social feeds, nonessential cookies, forms, or another analytics provider.
- Have a qualified reviewer check the Terms of Use, Privacy Notice, and
  Accessibility Statement for the chapter's exact status and Indiana requirements.

## Before accepting any donation

- Obtain written school or district approval for the recipient account,
  fundraising campaign, payment processor, and public solicitation language.
- Identify the legal recipient of funds and confirm whether it is eligible to
  receive tax-deductible contributions. Do not advertise deductibility based only
  on the chapter's school affiliation.
- Add the processor's name and privacy policy, accepted payment methods, refund
  and cancellation terms, donor-data handling, restricted-gift rules, and a
  contact for payment problems.
- Configure receipts and any required donor acknowledgments through the approved
  recipient. Never collect card or bank details by ordinary email.
- Re-review the support page, Terms of Use, and Privacy Notice before enabling the
  first payment.
- Keep `DONATIONS_ENABLED=false` until the live recipient name, Stripe account,
  payout destination, signed webhook, receipts, refund process, and success and
  cancellation flows have all been verified in production.
- Test minimum, maximum, malformed, duplicate, abandoned, delayed, failed, and
  refunded payments before launch. Confirm that no card or bank details pass
  through application logs, analytics, Supabase, or email.

## Before adding registration or student forms

- Map every requested field, why it is needed, who can access it, where it is
  stored, and when it will be deleted.
- Minimize collection, especially for students and children under 13. Obtain
  district review before collecting student information, emergency contacts,
  health information, media permissions, or parent/guardian consent.
- Add a notice at the point of collection and use a district-approved system
  rather than building a custom database unless the district approves it.

## Ongoing

- Test keyboard navigation, zoom, contrast, headings, labels, and image
  alternatives when pages change.
- Review policy text, analytics configuration, photos, external links, and contact
  information at least once each school year.
- Update the effective date only when the published policy actually changes.
