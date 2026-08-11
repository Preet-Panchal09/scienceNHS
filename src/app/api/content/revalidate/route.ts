import { revalidateTag } from "next/cache";
import { createContentRevalidationHandler } from "@/lib/content-revalidation";

export const POST = createContentRevalidationHandler({
  secret: process.env.SUPABASE_CONTENT_WEBHOOK_SECRET,
  revalidate: (tag) => revalidateTag(tag, { expire: 0 }),
});
