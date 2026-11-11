import { notFound } from "next/navigation";
import { BlogForm } from "@/components/admin/blog-form";
import { deskBasePath, readDesk } from "@/components/admin/desk";
import { DeleteForm } from "@/components/admin/login-form";
import { LoadError, Notice } from "@/components/admin/messages";
import { deleteBlogAction, updateBlogAction } from "@/lib/admin/actions";

export const instant = false;

export default async function EditBlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { slug } = await params;
  const { notice } = await searchParams;
  const base = deskBasePath();
  const loaded = await readDesk((store) => store.getBlog(slug));
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  if (!loaded.value) notFound();
  const item = loaded.value;
  return (
    <section>
      <Notice code={notice} />
      {item.ok ? (
        <>
          <h1 className="display mb-6 text-3xl text-ink">{item.record.post.title}</h1>
          <BlogForm action={updateBlogAction.bind(null, slug)} post={item.record.post} cancelHref={`${base}/blogs`} />
        </>
      ) : (
        <>
          <h1 className="display text-3xl text-ink">This post needs attention</h1>
          <p role="alert" className="mt-4 max-w-2xl text-sm leading-relaxed text-destructive">{item.message}</p>
        </>
      )}
      <DeleteForm action={deleteBlogAction.bind(null, slug)} noun="post" />
    </section>
  );
}
