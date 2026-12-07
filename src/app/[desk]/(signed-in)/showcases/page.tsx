import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError } from "@/components/admin/messages";
import { RecordList } from "@/components/admin/record-list";

export const instant = false;

export default async function ShowcasesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const base = deskBasePath();
  const { notice } = await searchParams;
  const loaded = await readDesk((store) => store.listShowcases());
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  return (
    <RecordList
      title="Spotlights"
      description="Drafts stay off the public site. A published spotlight needs a real photo; placeholder portraits stay hidden."
      createHref={`${base}/showcases/new`}
      createLabel="Add spotlight"
      notice={notice}
      rows={loaded.value.map((item) =>
        item.ok
          ? {
              href: `${base}/showcases/${item.record.showcase.id}`,
              title: item.record.showcase.name,
              meta: [item.record.showcase.group, item.record.showcase.classYear].join(" · "),
              status: item.record.showcase.status,
            }
          : {
              href: item.id ? `${base}/showcases/${item.id}` : undefined,
              title: item.id || "Unreadable spotlight",
              meta: "Could not be read",
              problem: item.message,
            }
      )}
    />
  );
}
