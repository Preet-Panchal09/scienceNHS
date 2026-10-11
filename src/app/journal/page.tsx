import type { Metadata } from "next";
import { connection } from "next/server";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { loadClubInfo, loadPublishedJournalEntries } from "@/lib/content";
import { toJournalSummary } from "@/lib/journal";
import { journalSubmissionUrl } from "@/lib/site";
import JournalClient from "./journal-client";

export const metadata: Metadata = {
  title: "Science NHS Journal",
  description:
    "Reproducible investigations, explanations, visuals, and reflections created by Center Grove students in grades 3–8.",
  alternates: { canonical: "/journal" },
};

export const instant = false;

export default async function JournalPage() {
  await connection();

  const [clubInfo, entries] = await Promise.all([
    loadClubInfo(),
    loadPublishedJournalEntries(),
  ]);

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <JournalClient
        entries={entries.map(toJournalSummary)}
        submissionUrl={journalSubmissionUrl}
        contactHref={`mailto:${clubInfo.sponsors[0]?.email ?? clubInfo.email}`}
      />
      <Footer />
    </>
  );
}
