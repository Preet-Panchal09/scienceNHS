import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/_components/legal-document";
import { loadClubInfo } from "@/lib/content";

const lastUpdated = "July 29, 2026";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Accessibility goals, known limitations, and contact information for the Center Grove Science NHS website.",
  alternates: {
    canonical: "/legal/accessibility",
  },
};

const listClass = "ml-5 list-disc space-y-2";

export default async function AccessibilityPage() {
  const clubInfo = await loadClubInfo();
  const sections = [
    {
      id: "commitment",
      title: "Our commitment",
      content: (
        <>
          <p>
            Center Grove Science NHS wants students, families, educators, and
            community members to be able to use this website regardless of
            ability, device, or assistive technology.
          </p>
          <p>
            Accessibility is treated as an ongoing practice, not a one-time
            certification. The chapter aims to follow the Web Content
            Accessibility Guidelines (WCAG) 2.2 Level AA where reasonably
            possible.
          </p>
        </>
      ),
    },
    {
      id: "measures",
      title: "Measures we take",
      content: (
        <>
          <p>The site is designed to support:</p>
          <ul className={listClass}>
            <li>keyboard navigation and visible keyboard focus;</li>
            <li>semantic headings, landmarks, and link labels;</li>
            <li>text alternatives for meaningful images;</li>
            <li>responsive layouts and browser text enlargement;</li>
            <li>sufficient text and interface contrast; and</li>
            <li>reduced motion when a visitor requests it through device settings.</li>
          </ul>
          <p>
            Automated checks and manual review are used during site updates, but
            they cannot identify every barrier.
          </p>
        </>
      ),
    },
    {
      id: "limitations",
      title: "Known limitations",
      content: (
        <>
          <p>
            Historical event photographs may have descriptions that provide
            context without identifying every person or visual detail. Some
            third-party pages, documents, email tools, or services reached by a
            link are outside the chapter’s control and may not meet the same
            accessibility goals.
          </p>
          <p>
            If a page, image, or linked resource prevents access to information,
            the chapter will try to provide the information in another reasonable
            format.
          </p>
        </>
      ),
    },
    {
      id: "feedback",
      title: "Report a barrier or request a format",
      content: (
        <>
          <p>
            Email {clubInfo.contact.sponsorName} at{" "}
            <a href={`mailto:${clubInfo.contact.sponsorEmail}`}>
              {clubInfo.contact.sponsorEmail}
            </a>
            . To help reproduce the issue, include as much of the following as you
            are comfortable sharing:
          </p>
          <ul className={listClass}>
            <li>the page address or name of the content;</li>
            <li>a short description of the problem;</li>
            <li>your browser, device, and assistive technology, if relevant; and</li>
            <li>the format or accommodation that would help.</li>
          </ul>
          <p>
            You do not need to disclose a disability to report a barrier or ask
            for public information in another format.
          </p>
        </>
      ),
    },
    {
      id: "assessment",
      title: "Assessment and updates",
      content: (
        <>
          <p>
            The statement reflects the chapter website as of the date shown
            above. It is not a claim that every page or third-party resource has
            been formally certified. The statement and site will be updated as
            barriers are found, standards change, or new features are added.
          </p>
          <p>
            For district-wide accessibility information, visit the{" "}
            <a
              href="https://www.centergrove.k12.in.us/accessibility"
              target="_blank"
              rel="noreferrer"
            >
              Center Grove Community School Corporation accessibility page
            </a>
            .
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalDocument
      title="Accessibility Statement"
      intro="How the site is built for access, where limitations may remain, and how to get help without friction."
      summary={
        <p>
          We aim for WCAG 2.2 AA, test the site during updates, and want to hear
          about barriers. An alternative format can be requested without
          disclosing a disability.
        </p>
      }
      lastUpdated={lastUpdated}
      sections={sections}
    />
  );
}
