import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/_components/legal-document";
import { loadClubInfo } from "@/lib/content";

const lastUpdated = "August 8, 2026";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How the Center Grove Science NHS website handles email, anonymous analytics, children’s privacy, and event photos.",
  alternates: {
    canonical: "/legal/privacy",
  },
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
            Vercel, an email provider, or another linked organization.
          </p>
          <p>
            The site is primarily an informational record of chapter activities.
            It currently has no user accounts, event-registration forms,
            advertising, or payment processing. It offers an optional monthly
            email newsletter signup, and the Science NHS Journal links to a
            separate Google Form for voluntary community submissions.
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
            <strong>Information you choose to send.</strong> Selecting an email
            link opens your own email service. The website does not receive the
            message, but the chapter advisor and the relevant school email systems
            will receive the information you include.
          </p>
          <p>
            <strong>Journal submissions.</strong> Selecting “Submit to the
            Journal” opens a Google Form operated outside this website. The form
            may ask for project details and the information needed for editorial
            review. Google and applicable school systems, rather than this public
            website, process the form response.
          </p>
          <p>
            <strong>Newsletter signup.</strong> If you join the monthly newsletter,
            Resend stores the email address you provide and manages your subscription
            status. The signup form does not ask for your name, school, grade, or
            other profile details.
          </p>
          <p>
            <strong>Anonymous site measurements.</strong> On Vercel deployments,
            Vercel Web Analytics records aggregated page-visit details such as the
            page, referrer, general location, browser, operating system, device
            type, and time. Vercel Speed Insights records similar device and route
            details with web-performance measurements. Vercel states that these
            products do not associate measurements with an individual visitor or
            IP address and do not reconstruct a browsing session across pages.
          </p>
          <p>
            <strong>Hosting and security data.</strong> Like most hosting
            providers, Vercel may process standard request and diagnostic data to
            deliver, secure, and maintain the site. Vercel’s own terms and privacy
            notice govern its processing.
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
            <li>review, edit, and—when approved—publish voluntary Journal submissions;</li>
            <li>send the requested monthly newsletter and process unsubscribes;</li>
            <li>understand which public pages are useful;</li>
            <li>measure and improve site accessibility, speed, and reliability;</li>
            <li>prevent abuse, investigate technical problems, and protect the site; and</li>
            <li>comply with applicable school policies or legal obligations.</li>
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
            Information may be handled by Vercel as the site’s hosting,
            analytics, and performance provider. Newsletter addresses are stored
            and managed in Resend only to deliver the requested newsletter and
            process unsubscribes. Other email communications may be handled by
            Center Grove’s email and technology providers and shared with
            appropriate school personnel when needed to respond.
          </p>
          <p>
            Journal form responses may be handled by Google and reviewed by
            authorized Science NHS editors or appropriate school personnel. Only
            approved public byline and project information should be transferred
            to the public Journal database.
          </p>
          <p>
            Information may also be disclosed when required by law, necessary to
            protect safety or the integrity of the site, or submitted with your
            direction or consent. Messages sent to a public-school email account
            may be subject to applicable district retention policies and public
            records requirements.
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
            This is a general-audience chapter information site and is not designed
            to collect personal information from children under 13 directly on
            the website. A child under 13 should not join the newsletter, email
            personal information, or complete the linked Journal submission form
            without permission from a parent, guardian, or supervising educator.
            If you believe a child has submitted personal information, contact the
            advisor so the matter can be reviewed and deleted where appropriate.
          </p>
          <p>
            The site includes photographs from chapter and community events. The
            chapter seeks to use images consistently with applicable school
            permissions and to avoid identifying younger children. If you are
            pictured, or you are the parent or guardian of someone pictured, you
            may request review, correction, or removal by identifying the page and
            image in an email to{" "}
            <a href={`mailto:${clubInfo.contact.sponsorEmail}`}>
              {clubInfo.contact.sponsorEmail}
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies and tracking choices",
      content: (
        <>
          <p>
            The site does not currently use advertising cookies. Vercel states
            that its Web Analytics product provides anonymous, aggregated
            measurements without third-party cookies. Because the current site
            does not use nonessential cookies, it does not display a cookie-consent
            banner.
          </p>
          <p>
            Browser privacy tools or content blockers may block analytics without
            preventing ordinary access to the site. If the chapter later adds a
            tool that uses nonessential cookies or collects additional personal
            information, this notice and any required consent controls should be
            updated before that tool launches.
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
            Newsletter subscriptions remain active until the subscriber uses the
            unsubscribe link or asks the advisor to remove the address. Unsubscribed
            records may be retained by Resend in a suppression list so the request
            not to send future mail can be honored. Other email is retained under
            normal school mailbox practices and any applicable district
            record-retention requirements. Aggregated analytics and technical data
            are retained according to Vercel’s settings and policies. Journal form
            responses are retained according to the form owner’s Google Workspace
            settings and applicable school practices.
          </p>
          <p>
            Reasonable steps are used to limit collection and protect the site,
            but no internet transmission, email system, or storage method can be
            guaranteed completely secure. Do not send payment-card numbers,
            government identifiers, medical information, or other sensitive
            information by email.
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
            Every newsletter includes an unsubscribe link. You may also ask what
            information the chapter has received from you by email, request a
            correction or deletion where appropriate, or raise a concern about a
            photograph. Some records may need to be retained when required by law,
            school policy, or to honor an unsubscribe request.
          </p>
          <p>
            Contact {clubInfo.contact.sponsorName} at{" "}
            <a href={`mailto:${clubInfo.contact.sponsorEmail}`}>
              {clubInfo.contact.sponsorEmail}
            </a>
            . You may also review the{" "}
            <a
              href="https://www.centergrove.k12.in.us/privacy-policy"
              target="_blank"
              rel="noreferrer"
            >
              Center Grove privacy policy
            </a>
            ,{" "}
            <a
              href="https://vercel.com/docs/analytics/privacy-policy"
              target="_blank"
              rel="noreferrer"
            >
              Vercel Web Analytics privacy documentation
            </a>
            , and{" "}
            <a
              href="https://vercel.com/docs/speed-insights/privacy-policy"
              target="_blank"
              rel="noreferrer"
            >
              Vercel Speed Insights privacy documentation
            </a>
            .
          </p>
          <p>
            This notice may change as the site’s features or legal obligations
            change. The effective date at the top will be revised when a material
            update is published.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalDocument
      title="Privacy Notice"
      intro="What this chapter site collects, what it deliberately does not collect, and how to raise a privacy or photo concern."
      summary={
        <p>
          No accounts, ads, payments, or event registration. The site uses Vercel’s
          anonymous, cookieless traffic and performance measurements. Personal
          information is provided only when someone joins the monthly newsletter,
          emails the advisor, or uses the separate Google Form for Journal submissions.
        </p>
      }
      lastUpdated={lastUpdated}
      sections={sections}
    />
  );
}
