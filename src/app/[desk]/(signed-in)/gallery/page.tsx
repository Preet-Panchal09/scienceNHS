import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError } from "@/components/admin/messages";
import { RecordList } from "@/components/admin/record-list";
import { galleryItemPath } from "@/lib/admin/paths";

export const instant = false;

function galleryHref(base: string, id: string): string | undefined {
  const split = id.lastIndexOf(":");
  if (split <= 0) return undefined;
  const collection = id.slice(0, split);
  const sort = Number(id.slice(split + 1));
  if (!Number.isInteger(sort) || sort < 0) return undefined;
  return galleryItemPath(base, collection, sort);
}

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const base = deskBasePath();
  const { notice } = await searchParams;
  const loaded = await readDesk((store) => store.listGallery());
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  return (
    <RecordList
      title="Photos"
      description="Home and about photos appear on those pages. Event photos appear when a published event uses the same gallery name. Use event:your-event-id for a draft event so the photos stay private."
      createHref={`${base}/gallery/new`}
      createLabel="Add photo"
      notice={notice}
      rows={loaded.value.map((item) =>
        item.ok
          ? {
              href: galleryItemPath(base, item.record.collectionKey, item.record.sortOrder),
              title: item.record.item.label,
              meta: `${item.record.collectionKey} · ${item.record.sortOrder}`,
            }
          : {
              href: galleryHref(base, item.id),
              title: item.id || "Unreadable photo",
              meta: "Could not be read",
              problem: item.message,
            }
      )}
    />
  );
}
