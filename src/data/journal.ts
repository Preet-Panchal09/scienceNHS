import type { JournalCategory } from "./types";

export const journalCategories = [
  "Mini Investigations",
  "Science Explained",
  "Visual Sciences",
  "Opinions & Reflections",
] as const satisfies readonly JournalCategory[];