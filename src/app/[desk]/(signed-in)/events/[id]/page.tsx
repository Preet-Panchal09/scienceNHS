import { notFound } from "next/navigation";
import { DeleteForm } from "@/components/admin/login-form";
import { EventForm } from "@/components/admin/event-form";
import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError, Notice } from "@/components/admin/messages";
import { deleteEventAction, updateEventAction } from "@/lib/admin/actions";

export const instant = false;

export default async function EditEventPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { id } = await params;
  const { notice } = await searchParams;
  const base = deskBasePath();
  const loaded = await readDesk((store) => store.getEvent(id));
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  if (!loaded.value) notFound();
  const item = loaded.value;
  return (
    <section>
      <Notice code={notice} />
      {item.ok ? (
        <>
          <h1 className="display mb-6 text-3xl text-ink">{item.record.event.title}</h1>
          <EventForm
            action={updateEventAction.bind(null, id)}
            event={item.record.event}
            eventDate={item.record.eventDate ?? ""}
            galleryCollection={item.record.galleryCollection ?? ""}
            cancelHref={`${base}/events`}
          />
        </>
      ) : (
        <>
          <h1 className="display text-3xl text-ink">This event needs attention</h1>
          <p role="alert" className="mt-4 max-w-2xl text-sm leading-relaxed text-destructive">{item.message}</p>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            It cannot be edited safely. You can delete it and create it again.
          </p>
        </>
      )}
      <DeleteForm action={deleteEventAction.bind(null, id)} noun="event" />
    </section>
  );
}
