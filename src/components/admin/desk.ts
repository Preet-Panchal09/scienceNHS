import "server-only";

import { notFound } from "next/navigation";
import { readAdminConfig } from "@/lib/admin/config";
import { getContentAdminStore } from "@/lib/admin/store-server";
import type { ContentAdminStore } from "@/lib/admin/store";

export function deskBasePath(): string {
  const config = readAdminConfig();
  if (!config) notFound();
  return `/${config.pathSegment}`;
}

export async function readDesk<T>(
  read: (store: ContentAdminStore) => Promise<T>
): Promise<{ ok: true; value: T } | { ok: false; message: string }> {
  try {
    return { ok: true, value: await read(getContentAdminStore()) };
  } catch (error) {
    console.error(
      "Content desk read failed.",
      error instanceof Error ? error.name : "unknown"
    );
    return {
      ok: false,
      message:
        "The content desk could not load this page. Check the server Supabase settings and try again.",
    };
  }
}
