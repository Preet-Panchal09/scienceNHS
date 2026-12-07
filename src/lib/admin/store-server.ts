import "server-only";

import { getSupabaseServiceRoleClient } from "../supabase/service-role.ts";
import { createContentAdminStore, type ContentAdminDatabase } from "./store.ts";

export function getContentAdminStore() {
  return createContentAdminStore(
    getSupabaseServiceRoleClient() as unknown as ContentAdminDatabase
  );
}
