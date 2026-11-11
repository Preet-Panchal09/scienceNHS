import { notFound } from "next/navigation";
import { deskBasePath, readDesk } from "@/components/admin/desk";
import { DeleteForm } from "@/components/admin/login-form";
import { LoadError, Notice } from "@/components/admin/messages";
import { ShowcaseForm } from "@/components/admin/simple-forms";
import { deleteShowcaseAction, updateShowcaseAction } from "@/lib/admin/actions";

export const instant = false;

export default async function EditShowcasePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { id } = await params;
  const { notice } = await searchParams;
  const base = deskBasePath();
  const loaded = await readDesk((store) => store.getShowcase(id));
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  if (!loaded.value) notFound();
  const item = loaded.value;
  return (
    <section>
      <Notice code={notice} />
      {item.ok ? (
        <>
          <h1 className="display mb-6 text-3xl text-ink">{item.record.showcase.name}</h1>
          <ShowcaseForm
            action={updateShowcaseAction.bind(null, id)}
            showcase={item.record.showcase}
            sortOrder={item.record.sortOrder}
            cancelHref={`${base}/showcases`}
          />
        </>
      ) : (
        <>
          <h1 className="display text-3xl text-ink">This spotlight needs attention</h1>
          <p role="alert" className="mt-4 max-w-2xl text-sm leading-relaxed text-destructive">{item.message}</p>
        </>
      )}
      <DeleteForm action={deleteShowcaseAction.bind(null, id)} noun="spotlight" />
    </section>
  );
}
