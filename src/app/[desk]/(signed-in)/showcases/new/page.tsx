import { deskBasePath } from "@/components/admin/desk";
import { ShowcaseForm } from "@/components/admin/simple-forms";
import { createShowcaseAction } from "@/lib/admin/actions";

export const instant = false;

export default function NewShowcasePage() {
  const base = deskBasePath();
  return (
    <section>
      <h1 className="display mb-6 text-3xl text-ink">Add spotlight</h1>
      <ShowcaseForm action={createShowcaseAction} cancelHref={`${base}/showcases`} />
    </section>
  );
}
