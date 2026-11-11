import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError } from "@/components/admin/messages";
import { RecordList } from "@/components/admin/record-list";

export const instant = false;

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const base = deskBasePath();
  const { notice } = await searchParams;
  const loaded = await readDesk((store) => store.listBlogs());
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  return (
    <RecordList
      title="Blogs"
      description="Drafts stay off the public site. A published post needs a cover image, a description of that image, and at least one body section."
      createHref={`${base}/blogs/new`}
      createLabel="Add post"
      notice={notice}
      rows={loaded.value.map((item) =>
        item.ok
          ? {
              href: `${base}/blogs/${item.record.post.slug}`,
              title: item.record.post.title,
              meta: item.record.post.publishedAt,
              status: item.record.post.status,
            }
          : {
              href: item.id ? `${base}/blogs/${item.id}` : undefined,
              title: item.id || "Unreadable post",
              meta: "Could not be read",
              problem: item.message,
            }
      )}
    />
  );
}
