export type ContentTagChange =
  | { table: "events" }
  | { table: "blog_posts" }
  | { table: "journal_entries" }
  | { table: "showcases" }
  | { table: "gallery_items"; collectionKeys: readonly string[] }
  | { table: "site_documents"; keys: readonly string[] };

/** Cache tags used by `src/lib/content.ts`, expired after a desk save. */
export function tagsForContentChange(change: ContentTagChange): string[] {
  const tags = new Set<string>(["content"]);
  switch (change.table) {
    case "events":
      tags.add("events");
      tags.add("galleries");
      break;
    case "blog_posts":
      tags.add("blogs");
      break;
    case "journal_entries":
      tags.add("journal");
      break;
    case "showcases":
      tags.add("showcases");
      break;
    case "gallery_items":
      tags.add("galleries");
      for (const key of change.collectionKeys) {
        if (key === "home") tags.add("gallery-home");
        else if (key === "about") tags.add("gallery-about");
        else if (key.startsWith("event:")) tags.add("events");
      }
      break;
    case "site_documents":
      tags.add("site-documents");
      for (const key of change.keys) tags.add(`site-document:${key}`);
      break;
    default: {
      const unreachable: never = change;
      return unreachable;
    }
  }
  return [...tags];
}
