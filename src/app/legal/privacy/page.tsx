import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/_components/legal-document";
import { SponsorContactLinks } from "@/components/sponsor-contact-links";
import { loadClubInfo } from "@/lib/content";

const lastUpdated = "September 30, 2026";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How the Center Grove Science NHS website handles email, analytics, forms, browser storage, and event photos.",
  alternates: { canonical: "/legal/privacy" },
};

const listClass = "ml-5 list-disc space-y-2";

export default async function PrivacyPage() {
  const clubInfo = await loadClubInfo();
  const sections = [
    {
      id: "scope",
      title: "Scope",
      content: (
        <>
          <p>
            This notice applies to this Center Grove High School Science National
            Honor Society chapter website. It does not govern websites or services
            operated by Center Grove Community School Corporation, SNHS National,
            Vercel, Resend, Google, Amazon, or another linked organization.
          </p>
          <p>
            The site is primarily an informational record of chapter activities.
            It has no user accounts, event-registration forms, advertising, or
            payment processing. It offers an optional monthly newsletter and may
            link to an Amazon wishlist for optional in-kind supplies. Journal and
            Spotlight pages link to separate Google Forms for voluntary submissions
            and nominations.
          </p>
        </>
      ),
    },
    {
      id: "information",
      title: "Information we handle",
      content: (
        <>
          <p>
            <strong>Email you choose to send.</strong> Selecting an email link
            opens your email service. The chapter advisors and applicable school
            email systems receive whatever information you include.
          </p>
          <p>
            <strong>Journal and Spotlight forms.</strong> Selecting a submission
            or nomination link opens a Google Form outside this website. Google,
            the form owner, and applicable school systems process the response.
            A Journal form may require Google sign-in. The forms may request the
            project or nomination details needed for editorial review.
          </p>
          <p>
            <strong>Amazon wishlist.</strong> Selecting the support wishlist link
            opens Amazon outside this website. Amazon processes any account,
            purchase, shipping, and related information under Amazon&apos;s privacy
            policy. This chapter site does not receive payment-card details from
            that purchase flow.
          </p>
          <p>
            <strong>Newsletter signup.</strong> Resend stores the email address you
            provide and manages subscription status. The form does not ask for a
            name, school, grade, or profile. Before confirmation, the address is
            placed in an encrypted link that expires after 24 hours. Resend may
            process delivery, bounce, unsubscribe, and, if enabled in the
            chapter&apos;s Resend settings, email-open or link-click events.
          </p>
          <p>
            <strong>Abuse prevention.</strong> Newsletter requests are limited
            using keyed hashes derived from the submitted email address and a
            trusted request address supplied by the hosting platform. The raw
            request address and email are not stored in the rate-limit table.
          </p>
          <p>
            <strong>Browser storage.</strong> After the newsletter invitation is
            dismissed or a signup succeeds, the site saves that choice in local
            storage so it does not keep showing the invitation. The value contains
            no email address and is not sent with ordinary page requests.
          </p>
          <p>
            <strong>Site measurements.</strong> On Vercel deployments, Web
            Analytics records page, referrer, general location, browser, operating
            system, device, and time details. Speed Insights records similar route
            and device details with performance measurements. Vercel says it does
            not store visitor IP addresses, derives privacy-preserving identifiers
            from request data, and discards those identifiers within 24 hours. The
            chapter receives aggregated reports.
          </p>
          <p>
            <strong>Hosting and security data.</strong> Vercel may process standard
            request and diagnostic data to deliver, secure, and maintain the site.
            Vercel&apos;s terms and privacy notice govern that processing.
          </p>
        </>
      ),
    },
    {
      id: "use",
      title: "How information is used",
      content: (
        <>
          <p>Information is used only as reasonably necessary to:</p>
          <ul className={listClass}>
            <li>respond to questions, partnership requests, or photo concerns;</li>
            <li>review, edit, and, when approved, publish voluntary submissions;</li>
            <li>send the requested newsletter and process unsubscribes;</li>
            <li>understand which public pages are useful;</li>
            <li>improve accessibility, speed, and reliability;</li>
            <li>prevent abuse and investigate technical problems; and</li>
            <li>comply with school policies or legal obligations.</li>
          </ul>
          <p>
            The chapter does not sell personal information or use it for
            cross-context behavioral advertising.
          </p>
        </>
      ),
    },
    {
      id: "sharing",
      title: "When information may be shared",
      content: (
        <>
          <p>
            Vercel handles hosting and site measurements. Resend handles newsletter
            addresses and delivery. Center Grove email and technology providers
            may handle messages sent to an advisor.
          </p>
          <p>
            Google and authorized Science NHS editors or school personnel may
            handle Journal and Spotlight form responses. Only approved public
            project, byline, and Spotlight information should be transferred to
            the public site database.
          </p>
          <p>
            Information may also be disclosed when required by law, needed to
            protect safety or site integrity, or submitted with your direction or
            consent. Messages sent to a public-school account may be subject to
            district retention practices and public-records requirements.
          </p>
        </>
      ),
    },
    {
      id: "children",
      title: "Children, students, and event photos",
      content: (
        <>
          <p>
            This is a general-audience chapter information site. You must be at
            least 13 to subscribe directly. A child under 13 should ask a parent,
            guardian, or supervising educator to contact an advisor instead of
            entering personal information in the newsletter, email, Journal, or
            Spotlight forms. Contact an advisor if you believe a child submitted
            personal information so it can be reviewed and deleted where appropriate.
          </p>
          <p>
            The site includes chapter and community-event photographs. The chapter
            seeks to use images consistently with school permissions and to avoid
            identifying younger children. A pictured person, parent, or guardian
            may request review, correction, or removal by identifying the page and
            image in an email to <SponsorContactLinks sponsors={clubInfo.sponsors} />.
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies and browser choices",
      content: (
        <>
          <p>
            The site does not use advertising cookies. Vercel describes its current
            site-measurement products as cookieless. Because the site does not use
            nonessential cookies, it does not display a cookie banner.
          </p>
          <p>
            The newsletter invitation uses local storage for the limited purpose
            described above. You can remove it through browser site-data settings;
            doing so may cause the invitation to appear again. Privacy tools may
            block analytics without preventing ordinary access to the site.
          </p>
        </>
      ),
    },
    {
      id: "retention-security",
      title: "Retention and security",
      content: (
        <>
          <p>
            Newsletter subscriptions remain active until the subscriber
            unsubscribes or asks an advisor for removal. Resend may keep an
            unsubscribed address on a suppression list to honor that choice.
            Confirmation links expire after 24 hours. Rate-limit records expire
            after 10 minutes and are deleted during later signup activity and by
            a scheduled daily cleanup.
          </p>
          <p>
            Other email follows school mailbox and district retention practices.
            Vercel retains analytics and technical data under its settings and
            policies. Google Form responses follow the form owner&apos;s Workspace
            settings and applicable school practices.
          </p>
          <p>
            Reasonable safeguards limit collection and protect the site, but no
            internet or storage method is completely secure. Do not email payment
            card numbers, government identifiers, medical information, or other
            sensitive information.
          </p>
        </>
      ),
    },
    {
      id: "choices-contact",
      title: "Your choices and questions",
      content: (
        <>
          <p>
            Every newsletter includes an unsubscribe link. You may ask what
            information the chapter received from you, request correction or
            deletion where appropriate, or raise a photo concern. Some records
            may be retained when required by law, school policy, or to honor an
            unsubscribe request.
          </p>
          <p>
            Contact <SponsorContactLinks sponsors={clubInfo.sponsors} />. You may
            also review the{" "}
            <a href="https://www.centergrove.k12.in.us/privacy-policy" target="_blank" rel="noreferrer">Center Grove privacy policy</a>,{" "}
            <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noreferrer">Vercel Web Analytics privacy documentation</a>,{" "}
            <a href="https://vercel.com/docs/speed-insights/privacy-policy" target="_blank" rel="noreferrer">Vercel Speed Insights privacy documentation</a>,{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a>, and{" "}
            <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=468496" target="_blank" rel="noreferrer">Amazon Privacy Notice</a>.
          </p>
          <p>
            This notice may change with the site&apos;s features or obligations. The
            effective date will be revised when a material update is published.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalDocument
      title="Privacy Notice"
      intro="What this chapter site handles, what it deliberately avoids collecting, and how to raise a privacy or photo concern."
      summary={
        <p>
          No accounts, ads, or on-site payments. Personal information is provided
          only through newsletter signup, advisor email, or separate Google Forms.
          An Amazon wishlist link, if offered, is handled on Amazon&apos;s site.
        </p>
      }
      lastUpdated={lastUpdated}
      sections={sections}
    />
  );
}
