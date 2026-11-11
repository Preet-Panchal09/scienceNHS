import { deskBasePath } from "@/components/admin/desk";
import { GalleryForm } from "@/components/admin/simple-forms";
import { createGalleryAction } from "@/lib/admin/actions";

export const instant = false;

export default function NewGalleryPage() {
  const base = deskBasePath();
  return (
    <section>
      <h1 className="display mb-6 text-3xl text-ink">Add photo</h1>
      <GalleryForm action={createGalleryAction} cancelHref={`${base}/gallery`} />
    </section>
  );
}
