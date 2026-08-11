import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/_components/legal-document";
import { SponsorContactLinks } from "@/components/sponsor-contact-links";
import { loadClubInfo } from "@/lib/content";

const lastUpdated = "August 10, 2026";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "The Center Grove Science NHS website accessibility goal, known limitations, testing approach, and contact process.",
  alternates: { canonical: "/legal/accessibility" },
};

const listClass = "ml-5 list-disc space-y-2";

export default async function AccessibilityPage() {
  const clubInfo = await loadClubInfo();
  const sections = [
    {
      id: "commitment",
      title: "Our accessibility goal",
      content: (
        <>
          <p>
            Center Grove Science NHS wants students, families, educators, and
            community members to use this website regardless of ability, device,
            or assistive technology.
          </p>
          <p>
            The chapter&apos;s design and engineering goal is WCAG 2.2 Level AA.
            This is an ongoing product goal, not a certification that every page
            or third-party resource conforms. Center Grove Community School
            Corporation determines the legal standards and compliance timelines
            that apply to district services, including obligations under the
            Americans with Disabilities Act.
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
            <li>a skip link, keyboard navigation, and visible keyboard focus;</li>
            <li>semantic headings, landmarks, labels, and descriptive links;</li>
            <li>text alternatives for meaningful images;</li>
            <li>responsive layouts, browser zoom, and text enlargement;</li>
            <li>text and interface contrast; and</li>
            <li>reduced motion when requested through device settings.</li>
          </ul>
          <p>
            Current reviews combine automated code checks with manual keyboard,
            focus-order, responsive-layout, zoom, heading, label, and image-text
            review. Those methods do not identify every barrier.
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
            The downloadable PDF for &quot;The Hidden Geometry of Soap
            Bubbles&quot; is text-searchable but is not tagged for assistive
            technology. Its Journal page now includes the complete article and
            activity as structured HTML, including the observation table.
          </p>
          <p>
            Journal submission and Spotlight nomination links open Google Forms.
            The Journal form may require Google sign-in, and third-party forms may
            not meet the same accessibility goals. Anyone unable to use a form may
            email an advisor for another way to provide the information.
          </p>
          <p>
            Historical photographs may have descriptions that give context without
            identifying every person or visual detail. Report an image description
            that does not communicate the important content.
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
            Email <SponsorContactLinks sponsors={clubInfo.sponsors} />. Include as
            much of the following as you are comfortable sharing:
          </p>
          <ul className={listClass}>
            <li>the page address or name of the content;</li>
            <li>a short description of the problem;</li>
            <li>your browser, device, and assistive technology, if relevant; and</li>
            <li>the format or accommodation that would help.</li>
          </ul>
          <p>
            You do not need to disclose a disability. The chapter aims to
            acknowledge a report within five school days and will work with the
            school to provide a reasonable alternative or escalate the issue when needed.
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
            This statement reflects the chapter site and the review methods above
            as of the effective date. It will be updated as barriers are found,
            standards change, or features are added.
          </p>
          <p>
            For district-wide information or escalation, visit the{" "}
            <a
              href="https://www.centergrove.k12.in.us/accessibility-statement"
              target="_blank"
              rel="noreferrer"
            >
              Center Grove Community School Corporation accessibility statement
            </a>.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalDocument
      title="Accessibility Statement"
      intro="The site's accessibility goal, current review methods, known limitations, and a direct way to ask for help."
      summary={
        <p>
          The chapter aims for WCAG 2.2 AA, tests the site during updates, lists
          known barriers, and provides alternatives without requiring anyone to
          disclose a disability.
        </p>
      }
      lastUpdated={lastUpdated}
      sections={sections}
    />
  );
}
