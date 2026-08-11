import type { GalleryItem } from "../data/types.ts";

type GalleryImageText = Pick<GalleryItem, "alt" | "caption" | "label" | "sublabel">;

/**
 * Builds a useful image description from the editorial metadata stored with a
 * gallery item. Captions take priority because they can describe the pictured
 * moment; label and sublabel remain a dependable fallback for older records.
 */
export function getGalleryImageAlt(item: GalleryImageText): string {
  const explicitAlt = item.alt?.trim();
  const label = item.label.trim();
  const caption = item.caption?.trim();
  const sublabel = item.sublabel.trim();
  const detail = caption || sublabel;

  if (explicitAlt) return explicitAlt;

  if (!detail || detail.toLocaleLowerCase() === label.toLocaleLowerCase()) {
    return label;
  }

  return `${label}: ${detail}`;
}
