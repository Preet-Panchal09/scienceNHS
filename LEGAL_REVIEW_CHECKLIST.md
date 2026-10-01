# Legal and privacy launch checklist

The public policies in `src/app/legal` describe the site as it exists on September 30,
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
- Confirm with the district which office or legal entity operates this chapter
  site. Do not publish a stronger district-ownership claim until that answer is
  documented.
- Confirm Resend account settings for open and click tracking. Keep engagement
  tracking disabled unless the school approves it and the public notice describes
  the exact setting in use.
- Confirm whether school-approved newsletter mail must include a postal address
  or additional sender identity, then add it to every edition if required.
- Confirm the faculty sponsor can reasonably acknowledge accessibility reports
  within five school days and knows the district escalation route.
- Have a qualified reviewer check the Terms of Use, Privacy Notice, and
  Accessibility Statement for the chapter's exact status and Indiana requirements.

## Before linking an Amazon wishlist or similar in-kind registry

- Confirm a faculty sponsor or other authorized adult owns and monitors the list.
- Confirm the ship-to address and recipients are appropriate under school policy.
- Prefer a shareable list URL without extra tracking parameters when possible.
- Keep site copy limited to in-kind supplies: do not describe wishlist purchases as
  cash donations processed by the chapter website, and do not claim tax deductibility.
- State clearly that checkout happens on Amazon under Amazon's terms and privacy policy.
- Re-check the Support page, Terms of Use, and Privacy Notice when the list URL changes.

## Before accepting any cash or online donation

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

## Before adding registration or student forms

- Map every requested field, why it is needed, who can access it, where it is
  stored, and when it will be deleted.
- Minimize collection, especially for students and children under 13. Obtain
  district review before collecting student information, emergency contacts,
  health information, media permissions, or parent/guardian consent.
- Add a notice at the point of collection and use a district-approved system
  rather than building a custom database unless the district approves it.
- Add the Journal license and editorial terms to the Google Form itself, require
  an affirmative acknowledgement, and identify any parent/guardian or media
  permission needed before publishing a minor's work, name, image, or story.

## Before publishing photos, Journal work, or Spotlights

- Record the district media-release or contributor permission supporting each
  identifiable student's photo, name, quote, and submitted work.
- Confirm the contributor has permission for every third-party image, chart,
  quotation, or copyrighted element included in a submission.
- Offer a non-Google route through a faculty sponsor and do not ask a child under
  13 to subscribe or submit personal information directly.
- Keep an accessible HTML equivalent with every new untagged PDF, or publish a
  properly tagged and manually checked PDF.

## Ongoing

- Test keyboard navigation, zoom, contrast, headings, labels, and image
  alternatives when pages change.
- Review policy text, analytics configuration, photos, external links, and contact
  information at least once each school year.
- Verify the production cron job and Supabase cleanup function are running and
  confirm expired rate-limit rows are removed.
- Update the effective date only when the published policy actually changes.
