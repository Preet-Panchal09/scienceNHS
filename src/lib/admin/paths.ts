export function galleryItemPath(
  base: string,
  collection: string,
  sortOrder: number,
  notice?: string
): string {
  const params = new URLSearchParams({
    collection,
    sort: String(sortOrder),
  });
  if (notice) params.set("notice", notice);
  return `${base}/gallery/item?${params.toString()}`;
}
