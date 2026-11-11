export const EVENT_CATEGORIES = ["Outreach", "Internal", "Community", "Fundraiser"] as const;
export const BLOG_CATEGORIES = ["Chapter News", "Science & Service", "Member Voices"] as const;
export const JOURNAL_CATEGORIES = [
  "Mini Investigations",
  "Science Explained",
  "Visual Sciences",
  "Opinions & Reflections",
] as const;
export const SHOWCASE_GROUPS = ["Student", "Alumni"] as const;
export const PUBLICATION_STATUSES = ["draft", "published"] as const;
export const GALLERY_ASPECTS = [
  ["aspect-video", "Wide (16:9)"],
  ["aspect-square", "Square"],
  ["aspect-[4/3]", "Standard (4:3)"],
  ["aspect-[3/4]", "Portrait (3:4)"],
  ["aspect-[4/5]", "Portrait (4:5)"],
] as const;

export const SITE_DOCUMENT_LABELS = {
  club_info: "Club information",
  stats: "Statistics",
  leadership: "Officers",
  mission_pillars: "Mission pillars",
  future_support_areas: "Support areas",
} as const;
