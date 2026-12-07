import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError } from "@/components/admin/messages";
import { RecordList } from "@/components/admin/record-list";

export const instant = false;

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const base = deskBasePath();
  const { notice } = await searchParams;
  const loaded = await readDesk((store) => store.listJournal());
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  return (
    <RecordList
      title="Journal"
      description="Drafts stay off the public site. Publishing needs one or two short sentences, four or five long sentences, and matching cover and PDF paths."
      createHref={`${base}/journal/new`}
      createLabel="Add entry"
      notice={notice}
      rows={loaded.value.map((item) =>
        item.ok
          ? {
              href: `${base}/journal/${item.record.entry.slug}`,
              title: item.record.entry.title,
              meta: [item.record.entry.publishedAt, item.record.entry.category].join(" · "),
              status: item.record.entry.status,
            }
          : {
              href: item.id ? `${base}/journal/${item.id}` : undefined,
              title: item.id || "Unreadable entry",
              meta: "Could not be read",
              problem: item.message,
            }
      )}
    />
  );
}
