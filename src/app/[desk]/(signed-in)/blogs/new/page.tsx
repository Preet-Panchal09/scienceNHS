import { BlogForm } from "@/components/admin/blog-form";
import { deskBasePath } from "@/components/admin/desk";
import { createBlogAction } from "@/lib/admin/actions";

export const instant = false;

export default function NewBlogPage() {
  const base = deskBasePath();
  return (
    <section>
      <h1 className="display mb-6 text-3xl text-ink">Add post</h1>
      <BlogForm action={createBlogAction} cancelHref={`${base}/blogs`} />
    </section>
  );
}
