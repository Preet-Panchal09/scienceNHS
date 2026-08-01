import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/_components/legal-document";
import { loadClubInfo } from "@/lib/content";

const lastUpdated = "July 31, 2026";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the Center Grove Science NHS chapter website.",
  alternates: {
    canonical: "/legal/terms",
  },
};

const listClass = "ml-5 list-disc space-y-2";

export default async function TermsPage() {
  const clubInfo = await loadClubInfo();
  const sections = [
    {
      id: "acceptance",
      title: "Agreement to these terms",
      content: (
        <>
          <p>
            These Terms of Use govern access to and use of this Center Grove High
            School Science National Honor Society chapter website. By using the
            site, you agree to these terms. If you do not agree, do not use the
            site.
          </p>
          <p>
            These terms apply only to the website. Participation in school or
            chapter activities remains subject to official school, district,
            event, safety, permission, and conduct requirements.
          </p>
        </>
      ),
    },
    {
      id: "chapter-information",
      title: "Chapter information and official sources",
      content: (
        <>
          <p>
            The site shares the work of the Science NHS chapter at{" "}
            {clubInfo.school}. It is maintained as a chapter information site. If
            site content conflicts with an official school or district
            announcement, calendar, policy, or safety direction, the official
            source controls.
          </p>
          <p>
            References to Center Grove, Science National Honor Society, community
            partners, or third-party organizations identify the chapter and its
            activities. They do not imply endorsement of unrelated products,
            services, statements, or linked websites.
          </p>
        </>
      ),
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      content: (
        <>
          <p>
            You may use the site for lawful, personal, educational, and
            informational purposes. You may not:
          </p>
          <ul className={listClass}>
            <li>attempt to disrupt, overload, bypass, probe, or gain unauthorized access to the site;</li>
            <li>introduce malicious code or use automated tools in a way that harms availability;</li>
            <li>misrepresent affiliation with the chapter, school, district, or another person;</li>
            <li>use site content to harass, identify, profile, or endanger a student or community participant;</li>
            <li>remove ownership notices or use names, logos, or photographs in a misleading way; or</li>
            <li>use the site or its content in violation of law or applicable school policy.</li>
          </ul>
        </>
      ),
    },
    {
      id: "content-rights",
      title: "Content and intellectual property",
      content: (
        <>
          <p>
            Text, layout, graphics, photographs, logos, and other materials may be
            owned by the chapter, school, district, student or community
            contributors, photographers, or other licensors. All rights remain
            with their respective owners.
          </p>
          <p>
            You may link to public pages and use brief excerpts for
            noncommercial, educational purposes with clear attribution when the
            law permits. No other license is granted. Do not reuse a student or
            event photograph, school mark, or chapter logo without permission
            from the appropriate rights holder.
          </p>
          <p>
            If you believe content infringes a right you own, email the advisor
            with the page URL, a description of the work, your contact details,
            and the basis for your request.
          </p>
        </>
      ),
    },
    {
      id: "events-science-safety",
      title: "Events, accuracy, and science safety",
      content: (
        <>
          <p>
            Event dates, locations, availability, activities, and descriptions
            may change or contain an error. Confirm time-sensitive information
            through official school or chapter communications before relying on
            it or traveling to an event.
          </p>
          <p>
            Event stories and photographs describe supervised chapter activities;
            they are not experiment instructions, safety training, medical
            guidance, or an invitation to recreate an activity without qualified
            adult supervision. Follow current instructions from teachers, event
            staff, guardians, manufacturers, and safety data sheets.
          </p>
          <p>
            Site content is general information and is not legal, tax, medical, or
            professional advice.
          </p>
        </>
      ),
    },
    {
      id: "students-photos",
      title: "Students, children, and photographs",
      content: (
        <>
          <p>
            Do not use the site to solicit information from students or identify
            younger community participants. Children under 13 should not send
            personal information through an email link without a parent or
            guardian.
          </p>
          <p>
            A person shown in a photograph, or that person’s parent or guardian,
            may request review or removal by identifying the page and image in an
            email to{" "}
            <a href={`mailto:${clubInfo.contact.sponsorEmail}`}>
              {clubInfo.contact.sponsorEmail}
            </a>
            . A request will be evaluated in light of applicable permissions,
            school policy, and legal obligations.
          </p>
        </>
      ),
    },
    {
      id: "third-parties",
      title: "Third-party links and services",
      content: (
        <p>
          Links to school, district, email, hosting, partner, or other third-party
          services are provided for convenience. The chapter does not control
          their content, availability, security, accessibility, or privacy
          practices. Your use of a third-party service is governed by that
          service’s own terms and policies.
        </p>
      ),
    },
    {
      id: "support",
      title: "Support and donation preview",
      content: (
        <>
          <p>
            The site includes a preview of future donation amounts, but it does
            not currently accept or process donations. Amounts selected in the
            preview remain in the visitor&apos;s browser and are not submitted,
            stored, or charged. Do not email cash details, payment-card
            information, bank information, or other sensitive financial data.
          </p>
          <p>
            Giving will remain disabled until the school-approved recipient,
            payment provider, charitable purpose, and public terms are confirmed.
            Before a transaction is available, the support page will present
            payment, refund, donor-privacy, restricted-gift, and receipt terms.
            The site makes no current representation that a future payment will
            be tax deductible. Donors should rely on the official receipt and
            consult their own tax advisor.
          </p>
        </>
      ),
    },
    {
      id: "disclaimers",
      title: "Disclaimers and limits of liability",
      content: (
        <>
          <p>
            To the fullest extent permitted by law, the site and its content are
            provided “as is” and “as available,” without warranties of accuracy,
            completeness, availability, fitness for a particular purpose,
            noninfringement, or uninterrupted operation.
          </p>
          <p>
            To the fullest extent permitted by law, the chapter and the site’s
            maintainers will not be liable for indirect, incidental, special,
            consequential, or punitive damages arising from use of, inability to
            use, or reliance on the site or a linked service. Nothing in these
            terms excludes or limits a responsibility that applicable law does
            not permit to be excluded or limited.
          </p>
        </>
      ),
    },
    {
      id: "changes-law-contact",
      title: "Changes, governing law, and contact",
      content: (
        <>
          <p>
            Site access or content may be changed, suspended, or removed at any
            time. These terms may also be revised. Continued use after revised
            terms are posted means the revised terms apply from their stated
            effective date.
          </p>
          <p>
            These terms are governed by the laws applicable in Indiana, without
            regard to conflict-of-law rules. If a provision is unenforceable, the
            remaining provisions continue to the extent allowed by law. These
            terms do not modify any official school or district policy.
          </p>
          <p>
            Questions may be sent to {clubInfo.contact.sponsorName} at{" "}
            <a href={`mailto:${clubInfo.contact.sponsorEmail}`}>
              {clubInfo.contact.sponsorEmail}
            </a>
            .
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalDocument
      title="Terms of Use"
      intro="The ground rules for using this chapter website and relying on its event, science, and future-support information."
      summary={
        <p>
          Use the site lawfully, verify event details through official channels,
          do not reuse student photos without permission, and do not treat event
          stories as unsupervised experiment instructions.
        </p>
      }
      lastUpdated={lastUpdated}
      sections={sections}
    />
  );
}
