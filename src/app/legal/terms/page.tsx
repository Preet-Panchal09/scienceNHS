import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/_components/legal-document";
import { SponsorContactLinks } from "@/components/sponsor-contact-links";
import { amazonWishlistUrl } from "@/config/site";
import { loadClubInfo } from "@/lib/content";

const lastUpdated = "September 30, 2026";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the Center Grove Science NHS chapter website.",
  alternates: { canonical: "/legal/terms" },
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
            These Terms of Use govern access to this Center Grove High School
            Science National Honor Society chapter website. By using the site,
            you agree to these terms. If you do not agree, do not use the site.
          </p>
          <p>
            Participation in school or chapter activities remains subject to
            official school, district, event, safety, permission, and conduct rules.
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
            The site shares the work of the Science NHS chapter at {clubInfo.school}.
            Chapter contributors maintain it with faculty-sponsor oversight. It is
            not the school corporation&apos;s general website and does not replace
            official school or district sources.
          </p>
          <p>
            If content conflicts with an official announcement, calendar, policy,
            permission, or safety direction, the official source controls.
            References to Center Grove, SNHS National, partners, or third parties
            do not imply endorsement of unrelated products or statements.
          </p>
        </>
      ),
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      content: (
        <>
          <p>You may use the site for lawful educational and informational purposes. You may not:</p>
          <ul className={listClass}>
            <li>disrupt, overload, bypass, probe, or gain unauthorized access to the site;</li>
            <li>introduce malicious code or automate requests in a way that harms availability;</li>
            <li>misrepresent affiliation with the chapter, school, district, or another person;</li>
            <li>harass, identify, profile, or endanger a student or participant;</li>
            <li>use a name, logo, photograph, or ownership notice misleadingly; or</li>
            <li>use the site or its content contrary to law or school policy.</li>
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
            contributors, photographers, or licensors. Rights remain with their
            respective owners.
          </p>
          <p>
            You may link to public pages and use brief excerpts for noncommercial
            educational purposes with attribution when the law permits. No other
            license is granted. Do not reuse a student or event photograph, school
            mark, or chapter logo without the appropriate rights holder&apos;s permission.
          </p>
          <p>
            To report possible infringement, email an advisor with the page URL,
            a description of the work, contact details, and the basis for the request.
          </p>
        </>
      ),
    },
    {
      id: "submissions",
      title: "Journal submissions and Spotlight nominations",
      content: (
        <>
          <p>
            Submit only work and information you are permitted to share. Do not
            include private student records, sensitive personal information,
            copyrighted material you cannot authorize, or an identifiable person&apos;s
            image or story without the permissions required by school policy and law.
          </p>
          <p>
            You keep ownership of original work. By voluntarily submitting material
            for publication, you give the chapter a nonexclusive, royalty-free
            permission to review, fact-check, edit for length, clarity, accessibility,
            safety, and formatting, and to publish and promote the approved material
            on this chapter website and chapter communications. The chapter will not
            materially change a contributor&apos;s scientific conclusion or personal
            account without further approval.
          </p>
          <p>
            Submission does not guarantee publication. Editors may decline, postpone,
            correct, or remove material for quality, safety, privacy, permissions, or
            school-policy reasons. Contact an advisor before publication to withdraw
            a submission, or afterward to request a correction or removal.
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
            Event details may change or contain an error. Confirm time-sensitive
            information through official school or chapter communications before
            relying on it or traveling.
          </p>
          <p>
            Event stories and Journal articles are educational information, not
            safety training, medical guidance, or a substitute for qualified adult
            supervision. An activity description may omit hazards or controls needed
            for a particular setting. Follow current instructions from teachers,
            guardians, manufacturers, and safety data sheets. Stop if an activity
            cannot be completed safely.
          </p>
          <p>Site content is not legal, tax, medical, or professional advice.</p>
        </>
      ),
    },
    {
      id: "newsletter",
      title: "Newsletter",
      content: (
        <>
          <p>
            You must be at least 13 to subscribe directly. Signup uses email
            confirmation; no subscription begins until the confirmation button is
            selected. Every edition includes an unsubscribe method.
          </p>
          <p>
            Delivery is not guaranteed. You may unsubscribe at any time, and the
            chapter may stop the newsletter or remove addresses when needed for
            security, compliance, or delivery quality.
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
            younger participants. A child under 13 should ask an adult to contact
            an advisor instead of entering personal information in a linked form.
          </p>
          <p>
            A pictured person, parent, or guardian may request review or removal by
            identifying the page and image in an email to{" "}
            <SponsorContactLinks sponsors={clubInfo.sponsors} />. Requests are
            evaluated under applicable permissions, school policy, and law.
          </p>
        </>
      ),
    },
    {
      id: "third-parties",
      title: "Third-party links and services",
      content: (
        <p>
          Linked school, Google, Amazon, email, hosting, partner, or other services are
          provided for convenience. The chapter does not control their content,
          availability, security, accessibility, or privacy. Their own terms and
          policies apply.
        </p>
      ),
    },
    {
      id: "support",
      title: "Support, supplies, and future donations",
      content: (
        <>
          <p>
            This website does not accept cash donations and does not process payments,
            store payment-card data, or complete purchase transactions. Do not email
            payment-card, bank, or other sensitive financial information.
          </p>
          <p>
            The Support SNHS page may link to a chapter Amazon wishlist for optional
            in-kind supplies. Selecting that link opens Amazon. Any purchase is a
            transaction between you and Amazon (or an Amazon seller) under Amazon&apos;s
            terms and privacy policy. The chapter does not control Amazon pricing,
            availability, shipping, returns, or account requirements. Wishlist items
            may change. No representation is made that a wishlist purchase is tax
            deductible. The current wishlist is published at{" "}
            <a href={amazonWishlistUrl} target="_blank" rel="noopener noreferrer">
              Amazon
            </a>
            .
          </p>
          <p>
            Before cash or online payment giving is enabled on this site, the page must
            identify the school-approved recipient and processor and provide payment,
            refund, donor-privacy, and receipt terms. No current representation is made
            that a future payment will be tax deductible.
          </p>
        </>
      ),
    },
    {
      id: "disclaimers",
      title: "Availability and legal protections",
      content: (
        <>
          <p>
            The site is provided for general information and may be incomplete,
            unavailable, or changed without notice. Verify important information
            through official sources.
          </p>
          <p>
            Nothing in these terms expands or limits any right, responsibility,
            immunity, defense, or remedy established by applicable law or official
            school or district policy.
          </p>
        </>
      ),
    },
    {
      id: "changes-law-contact",
      title: "Changes, applicable law, and contact",
      content: (
        <>
          <p>
            Site access or content may be changed, suspended, or removed. Revised
            terms apply from their posted effective date. Indiana and other
            applicable law governs; these terms do not modify school or district policy.
          </p>
          <p>Questions may be sent to <SponsorContactLinks sponsors={clubInfo.sponsors} />.</p>
        </>
      ),
    },
  ];

  return (
    <LegalDocument
      title="Terms of Use"
      intro="Ground rules for using this chapter site, contributing work, and relying on its science and event information."
      summary={
        <p>
          Use the site lawfully, verify important details through official
          channels, respect student privacy and ownership, and follow supervision
          and safety guidance for any science activity.
        </p>
      }
      lastUpdated={lastUpdated}
      sections={sections}
    />
  );
}
