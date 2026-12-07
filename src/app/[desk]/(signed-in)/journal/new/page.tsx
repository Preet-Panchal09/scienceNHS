import { deskBasePath } from "@/components/admin/desk";
import { JournalForm } from "@/components/admin/simple-forms";
import { createJournalAction } from "@/lib/admin/actions";

export const instant = false;

export default function NewJournalPage() {
  const base = deskBasePath();
  return (
    <section>
      <h1 className="display mb-6 text-3xl text-ink">Add journal entry</h1>
      <JournalForm action={createJournalAction} cancelHref={`${base}/journal`} />
    </section>
  );
}
