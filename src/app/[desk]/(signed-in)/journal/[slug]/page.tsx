import { notFound } from "next/navigation";
import { deskBasePath, readDesk } from "@/components/admin/desk";
import { DeleteForm } from "@/components/admin/login-form";
import { LoadError, Notice } from "@/components/admin/messages";
import { JournalForm } from "@/components/admin/simple-forms";
import { deleteJournalAction, updateJournalAction } from "@/lib/admin/actions";

export const instant = false;

export default async function EditJournalPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { slug } = await params;
  const { notice } = await searchParams;
  const base = deskBasePath();
  const loaded = await readDesk((store) => store.getJournal(slug));
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  if (!loaded.value) notFound();
  const item = loaded.value;
  return (
    <section>
      <Notice code={notice} />
      {item.ok ? (
        <>
          <h1 className="display mb-6 text-3xl text-ink">{item.record.entry.title}</h1>
          <JournalForm action={updateJournalAction.bind(null, slug)} entry={item.record.entry} cancelHref={`${base}/journal`} />
        </>
      ) : (
        <>
          <h1 className="display text-3xl text-ink">This entry needs attention</h1>
          <p role="alert" className="mt-4 max-w-2xl text-sm leading-relaxed text-destructive">{item.message}</p>
        </>
      )}
      <DeleteForm action={deleteJournalAction.bind(null, slug)} noun="journal entry" />
    </section>
  );
}
