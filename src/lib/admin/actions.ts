"use server";

import { updateTag } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { clearDeskSession, loginWithPassword, requireDeskSession } from "./auth.ts";
import { readAdminConfig } from "./config.ts";
import { idleFormState, type AdminFormState } from "./form-state.ts";
import {
  buildBlogWrite,
  buildClubInfoWrite,
  buildEventWrite,
  buildGalleryWrite,
  buildJournalWrite,
  buildLeadershipWrite,
  buildMissionWrite,
  buildShowcaseWrite,
  buildStatsWrite,
  buildSupportWrite,
  isSiteDocumentKey,
  type WriteResult,
} from "./records.ts";
import { ContentAdminError } from "./store.ts";
import { getContentAdminStore } from "./store-server.ts";
import { galleryItemPath } from "./paths.ts";
import { tagsForContentChange, type ContentTagChange } from "./tags.ts";

function failure(result: WriteResult<unknown>): AdminFormState | null {
  if (result.ok) return null;
  return { status: "error", message: result.message, issues: result.issues };
}

function toFormError(error: unknown): AdminFormState {
  unstable_rethrow(error);
  if (error instanceof ContentAdminError) {
    return { status: "error", message: error.message };
  }
  console.error("Content desk request failed.");
  return {
    status: "error",
    message: "Something went wrong. Refresh the page and try again.",
  };
}

async function commit(change: ContentTagChange, run: () => Promise<void>): Promise<void> {
  await requireDeskSession();
  await run();
  for (const tag of tagsForContentChange(change)) updateTag(tag);
}

function confirmed(formData: FormData): boolean {
  return formData.get("confirm") === "yes";
}

function withoutKey(row: object, key: string): Record<string, unknown> {
  const next: Record<string, unknown> = { ...row };
  return Object.fromEntries(Object.entries(next).filter(([entry]) => entry !== key));
}

export async function loginAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const value = formData.get("password");
  const password = typeof value === "string" ? value : "";
  try {
    const result = await loginWithPassword(password);
    if (!result.ok) return { status: "error", message: result.message };
  } catch (error) {
    return toFormError(error);
  }
  const config = readAdminConfig();
  if (!config) return { status: "error", message: "The content desk is not available." };
  redirect(`/${config.pathSegment}/home`);
}

export async function logoutAction(): Promise<void> {
  const config = readAdminConfig();
  await clearDeskSession();
  redirect(config ? `/${config.pathSegment}` : "/");
}

export async function createEventAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildEventWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "events" }, () => getContentAdminStore().insertEvent(built.row));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return { status: "error", message: "Saved, but the desk path is unavailable." };
  redirect(`/${config.pathSegment}/events/${built.row.id}?notice=created`);
}

export async function updateEventAction(
  id: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildEventWrite(formData, id);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "events" }, () =>
      getContentAdminStore().updateEvent(id, withoutKey(built.row, "id"))
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/events/${id}?notice=updated`);
}

export async function deleteEventAction(
  id: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  if (!confirmed(formData)) {
    return { status: "error", message: "Check the box to confirm deletion." };
  }
  const config = readAdminConfig();
  try {
    await commit({ table: "events" }, () => getContentAdminStore().deleteEvent(id));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/events?notice=deleted`);
}

export async function createBlogAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildBlogWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "blog_posts" }, () => getContentAdminStore().insertBlog(built.row));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/blogs/${built.row.slug}?notice=created`);
}

export async function updateBlogAction(
  slug: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildBlogWrite(formData, slug);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "blog_posts" }, () =>
      getContentAdminStore().updateBlog(slug, withoutKey(built.row, "slug"))
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/blogs/${slug}?notice=updated`);
}

export async function deleteBlogAction(
  slug: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  if (!confirmed(formData)) {
    return { status: "error", message: "Check the box to confirm deletion." };
  }
  const config = readAdminConfig();
  try {
    await commit({ table: "blog_posts" }, () => getContentAdminStore().deleteBlog(slug));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/blogs?notice=deleted`);
}

export async function createJournalAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildJournalWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "journal_entries" }, () => getContentAdminStore().insertJournal(built.row));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/journal/${built.row.slug}?notice=created`);
}

export async function updateJournalAction(
  slug: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildJournalWrite(formData, slug);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "journal_entries" }, () =>
      getContentAdminStore().updateJournal(slug, withoutKey(built.row, "slug"))
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/journal/${slug}?notice=updated`);
}

export async function deleteJournalAction(
  slug: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  if (!confirmed(formData)) {
    return { status: "error", message: "Check the box to confirm deletion." };
  }
  const config = readAdminConfig();
  try {
    await commit({ table: "journal_entries" }, () => getContentAdminStore().deleteJournal(slug));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/journal?notice=deleted`);
}

export async function createShowcaseAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildShowcaseWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "showcases" }, () => getContentAdminStore().insertShowcase(built.row));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/showcases/${built.row.id}?notice=created`);
}

export async function updateShowcaseAction(
  id: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildShowcaseWrite(formData, id);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit({ table: "showcases" }, () =>
      getContentAdminStore().updateShowcase(id, withoutKey(built.row, "id"))
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/showcases/${id}?notice=updated`);
}

export async function deleteShowcaseAction(
  id: string,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  if (!confirmed(formData)) {
    return { status: "error", message: "Check the box to confirm deletion." };
  }
  const config = readAdminConfig();
  try {
    await commit({ table: "showcases" }, () => getContentAdminStore().deleteShowcase(id));
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/showcases?notice=deleted`);
}

export async function createGalleryAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildGalleryWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  const keys = [built.row.collection_key];
  try {
    await commit({ table: "gallery_items", collectionKeys: keys }, () =>
      getContentAdminStore().insertGallery(built.row)
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(
    galleryItemPath(
      `/${config.pathSegment}`,
      built.row.collection_key,
      built.row.sort_order,
      "created"
    )
  );
}

export async function updateGalleryAction(
  collectionKey: string,
  sortOrder: number,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildGalleryWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  const config = readAdminConfig();
  try {
    await commit(
      {
        table: "gallery_items",
        collectionKeys: [collectionKey, built.row.collection_key],
      },
      () => getContentAdminStore().updateGallery(collectionKey, sortOrder, built.row)
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(
    galleryItemPath(
      `/${config.pathSegment}`,
      built.row.collection_key,
      built.row.sort_order,
      "updated"
    )
  );
}

export async function deleteGalleryAction(
  collectionKey: string,
  sortOrder: number,
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  if (!confirmed(formData)) {
    return { status: "error", message: "Check the box to confirm deletion." };
  }
  const config = readAdminConfig();
  try {
    await commit({ table: "gallery_items", collectionKeys: [collectionKey] }, () =>
      getContentAdminStore().deleteGallery(collectionKey, sortOrder)
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/gallery?notice=deleted`);
}

async function saveDocument(
  key: string,
  value: unknown
): Promise<AdminFormState> {
  if (!isSiteDocumentKey(key)) {
    return { status: "error", message: "That site document cannot be edited here." };
  }
  const config = readAdminConfig();
  try {
    await commit({ table: "site_documents", keys: [key] }, () =>
      getContentAdminStore().saveSiteDocument(key, value)
    );
  } catch (error) {
    return toFormError(error);
  }
  if (!config) return idleFormState;
  redirect(`/${config.pathSegment}/site/${key}?notice=updated`);
}

export async function saveClubInfoAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildClubInfoWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  return saveDocument("club_info", built.row);
}

export async function saveStatsAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildStatsWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  return saveDocument("stats", built.row);
}

export async function saveLeadershipAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildLeadershipWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  return saveDocument("leadership", built.row);
}

export async function saveMissionAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildMissionWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  return saveDocument("mission_pillars", built.row);
}

export async function saveSupportAction(
  _state: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  const built = buildSupportWrite(formData);
  const invalid = failure(built);
  if (invalid || !built.ok) return invalid ?? idleFormState;
  return saveDocument("future_support_areas", built.row);
}
