import type { Showcase } from "@/data/types";
import { parseDateOnly } from "./dates.ts";

const PLACEHOLDER_PHOTOS = new Set([
  "/photos/showcases/aisha-patel.svg",
  "/photos/showcases/eli-thompson.svg",
  "/photos/showcases/jordan-reed.svg",
  "/photos/showcases/maya-chen.svg",
]);

export function getVisibleShowcases(
  showcases: readonly Showcase[]
): Showcase[] {
  return showcases.filter(
    (showcase) =>
      showcase.status === "published" &&
      !PLACEHOLDER_PHOTOS.has(showcase.photo)
  );
}

export function getShowcaseDate(
  showcase: Pick<Showcase, "publishedAt">
): Date | null {
  return parseDateOnly(showcase.publishedAt);
}

export function getRecentShowcases(
  showcases: readonly Showcase[],
  limit = 2
): Showcase[] {
  return getVisibleShowcases(showcases)
    .filter((showcase) => getShowcaseDate(showcase) !== null)
    .toSorted(
      (a, b) =>
        (getShowcaseDate(b)?.getTime() ?? 0) -
        (getShowcaseDate(a)?.getTime() ?? 0)
    )
    .slice(0, Math.max(0, limit));
}
