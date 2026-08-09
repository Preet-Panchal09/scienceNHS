import type { Showcase } from "@/data/types";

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
    (showcase) => !PLACEHOLDER_PHOTOS.has(showcase.photo)
  );
}
