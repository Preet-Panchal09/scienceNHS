// Science NHS Journal content
// ============================
// Community submissions arrive through the configured Google Form. After the
// editorial team approves an entry, add it to Supabase as a draft and change
// its status to "published" only after the final reproducibility review.

export const journalCategories = [
  "Mini Investigations",
  "Science Explained",
  "Visual Sciences",
  "Opinions & Reflections",
] as const;

export type JournalCategory = (typeof journalCategories)[number];
export type JournalStatus = "published" | "draft";

export interface JournalAuthor {
  /** Use only the public display name approved during editorial review. */
  name: string;
  /** Grade 3 through 8. */
  grade: number;
  /** Optional, and only published with approval. */
  school?: string;
}

export interface JournalProcedureStep {
  title: string;
  description: string;
}

export interface JournalSource {
  label: string;
  url?: string;
}

export type JournalEvidenceBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption: string; source?: string }
  | {
      type: "table";
      caption: string;
      columns: string[];
      rows: string[][];
      summary: string;
      source?: string;
    };

export interface JournalEntry {
  /** Public URL: /journal/[slug]. Keep stable after publishing. */
  slug: string;
  title: string;
  status: JournalStatus;
  category: JournalCategory;
  /** Use YYYY-MM-DD. */
  publishedAt: string;
  author: JournalAuthor;
  editor?: string;
  excerpt: string;
  question: string;
  coverImage: string;
  coverAlt: string;
  materials: string[];
  safetyNotes: string[];
  procedure: JournalProcedureStep[];
  evidence: JournalEvidenceBlock[];
  results: string[];
  limitations: string[];
  improvements: string[];
  recreationNotes: string;
  sources: JournalSource[];
  featured: boolean;
}

/**
 * Repository fallback for local development and Supabase outages. Community
 * entries are intentionally not fabricated here; approved records live in the
 * journal_entries table.
 */
export const journalEntries: JournalEntry[] = [];
