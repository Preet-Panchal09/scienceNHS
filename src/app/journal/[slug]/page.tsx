import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { JournalEntryDetail } from "@/components/journal-entry-detail";
import { Nav } from "@/components/nav";
import {
  loadClubInfo,
  loadJournalEntry,
  loadPublishedJournalEntries,
} from "@/lib/content";
import { journalSubmissionUrl } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await loadPublishedJournalEntries()).map((entry) => ({
    slug: entry.slug,
  }));
}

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
    description: entry.excerpt,
    alternates: { canonical: `/journal/${entry.slug}` },
    openGraph: {
      title: entry.title,
      description: entry.excerpt,
      type: "article",
      publishedTime: entry.publishedAt,
      authors: [entry.author.name],
      images: [{ url: entry.coverImage, alt: entry.coverAlt }],
    },
  };
}

export default async function JournalEntryPage({ params }: PageProps) {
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
      <Nav clubInfo={clubInfo} />
      <JournalEntryDetail
        entry={entry}
        relatedEntries={relatedEntries}
        submissionUrl={journalSubmissionUrl}
      />
      <Footer />
    </>
  );
}
