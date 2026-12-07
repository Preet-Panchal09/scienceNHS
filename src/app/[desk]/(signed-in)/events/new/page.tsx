import { EventForm } from "@/components/admin/event-form";
import { deskBasePath } from "@/components/admin/desk";
import { createEventAction } from "@/lib/admin/actions";

export const instant = false;

export default function NewEventPage() {
  const base = deskBasePath();
  return (
    <section>
      <h1 className="display mb-6 text-3xl text-ink">Add event</h1>
      <EventForm action={createEventAction} cancelHref={`${base}/events`} />
    </section>
  );
}
