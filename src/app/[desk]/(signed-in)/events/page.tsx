import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError } from "@/components/admin/messages";
import { RecordList } from "@/components/admin/record-list";

export const instant = false;

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const base = deskBasePath();
  const { notice } = await searchParams;
  const loaded = await readDesk((store) => store.listEvents());
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  return (
    <RecordList
      title="Events"
      description="Drafts stay off the public site. A published event needs a date, time, location, short description, and image path."
      createHref={`${base}/events/new`}
      createLabel="Add event"
      notice={notice}
      rows={loaded.value.map((item) =>
        item.ok
          ? {
              href: `${base}/events/${item.record.event.id}`,
              title: item.record.event.title,
              meta: [item.record.eventDate ?? "No date", item.record.event.category].join(" · "),
              status: item.record.event.status,
            }
          : {
              href: item.id ? `${base}/events/${item.id}` : undefined,
              title: item.id || "Unreadable event",
              meta: "Could not be read",
              problem: item.message,
            }
      )}
    />
  );
}
