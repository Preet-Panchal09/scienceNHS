import { notFound } from "next/navigation";
import { deskBasePath, readDesk } from "@/components/admin/desk";
import { DeleteForm } from "@/components/admin/login-form";
import { LoadError, Notice } from "@/components/admin/messages";
import { GalleryForm } from "@/components/admin/simple-forms";
import { deleteGalleryAction, updateGalleryAction } from "@/lib/admin/actions";

export const instant = false;

export default async function EditGalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string; sort?: string; notice?: string }>;
}) {
  const { collection, sort, notice } = await searchParams;
  const sortOrder = Number(sort);
  if (!collection || !Number.isInteger(sortOrder) || sortOrder < 0) notFound();
  const base = deskBasePath();
  const loaded = await readDesk((store) => store.getGalleryItem(collection, sortOrder));
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  if (!loaded.value) notFound();
  const item = loaded.value;
  return (
    <section>
      <Notice code={notice} />
      {item.ok ? (
        <>
          <h1 className="display mb-6 text-3xl text-ink">{item.record.item.label}</h1>
          <GalleryForm
            action={updateGalleryAction.bind(null, collection, sortOrder)}
            item={item.record.item}
            collectionKey={item.record.collectionKey}
            sortOrder={item.record.sortOrder}
            cancelHref={`${base}/gallery`}
          />
        </>
      ) : (
        <>
          <h1 className="display text-3xl text-ink">This photo needs attention</h1>
          <p role="alert" className="mt-4 max-w-2xl text-sm leading-relaxed text-destructive">{item.message}</p>
        </>
      )}
      <DeleteForm action={deleteGalleryAction.bind(null, collection, sortOrder)} noun="photo" />
    </section>
  );
}
