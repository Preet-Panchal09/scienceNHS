import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Footer } from "@/components/footer";
import { JsonLdScript } from "@/components/json-ld";
import { JournalEntryDetail } from "@/components/journal-entry-detail";
import { Nav } from "@/components/nav";
import {
  loadClubInfo,
  loadJournalEntry,
  loadPublishedJournalEntries,
} from "@/lib/content";
import { journalSubmissionUrl } from "@/lib/site";
import { buildJournalArticleJsonLd } from "@/lib/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = await loadJournalEntry(slug);

  if (!entry) {
    return {
      title: "Journal Entry Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: entry.title,
    description: entry.shortSummary,
    alternates: { canonical: `/journal/${entry.slug}` },
    openGraph: {
      title: entry.title,
      description: entry.shortSummary,
      type: "article",
      publishedTime: entry.publishedAt,
      images: [{ url: entry.coverImageHref, alt: `Cover of ${entry.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.shortSummary,
      images: [
        { url: entry.coverImageHref, alt: `Cover of ${entry.title}` },
      ],
    },
  };
}

export default async function JournalEntryPage({ params }: PageProps) {
  await connection();

  const { slug } = await params;
  const [clubInfo, entry, entries] = await Promise.all([
    loadClubInfo(),
    loadJournalEntry(slug),
    loadPublishedJournalEntries(),
  ]);
  if (!entry) notFound();

  const relatedEntries = entries
    .filter(
      (candidate) =>
        candidate.slug !== entry.slug && candidate.category === entry.category
    )
    .slice(0, 2);

  return (
    <>
      <JsonLdScript data={buildJournalArticleJsonLd(entry)} />
      <Nav clubInfo={clubInfo} />
      <JournalEntryDetail
        entry={entry}
        relatedEntries={relatedEntries}
        submissionUrl={journalSubmissionUrl}
        contactHref={`mailto:${clubInfo.sponsors[0]?.email ?? clubInfo.email}`}
      />
      <Footer />
    </>
  );
}
