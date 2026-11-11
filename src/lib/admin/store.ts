import {
  ContentValidationError,
  parseBlogRow,
  parseClubInfo,
  parseEventRow,
  parseGalleryRow,
  parseJournalRow,
  parseLeadership,
  parseMissionPillars,
  parseShowcaseRow,
  parseSiteDocumentRow,
  parseStats,
  parseSupportAreas,
  type StoredClubInfo,
} from "../content-schema.ts";
import type { BlogPost, Event, GalleryItem, JournalEntry, LeadershipMember, MissionPillar, Showcase, SiteStat, SupportArea } from "../../data/types.ts";
import type { SiteDocumentKey } from "./records.ts";

export class ContentAdminError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentAdminError";
  }
}

interface QueryError {
  message: string;
  code?: string;
}

interface QueryResult {
  data: unknown;
  error: QueryError | null;
}

export interface AdminFilter extends PromiseLike<QueryResult> {
  select(columns?: string): AdminFilter;
  eq(column: string, value: string | number | boolean | null): AdminFilter;
  order(column: string, options?: { ascending?: boolean }): AdminFilter;
  maybeSingle(): Promise<QueryResult>;
}

export interface AdminTable {
  select(columns?: string): AdminFilter;
  insert(values: Record<string, unknown> | Record<string, unknown>[]): AdminFilter;
  update(values: Record<string, unknown>): AdminFilter;
  delete(): AdminFilter;
}

export interface ContentAdminDatabase {
  from(table: string): AdminTable;
}

export interface AdminEvent {
  event: Event;
  eventDate: string | null;
  galleryCollection: string | null;
  updatedAt: string | null;
}

export interface AdminBlog {
  post: BlogPost;
  updatedAt: string | null;
}

export interface AdminJournal {
  entry: JournalEntry;
  updatedAt: string | null;
}

export interface AdminShowcase {
  showcase: Showcase;
  sortOrder: number;
  updatedAt: string | null;
}

export interface AdminGalleryItem {
  collectionKey: string;
  sortOrder: number;
  item: GalleryItem;
  updatedAt: string | null;
}

export interface InvalidAdminRecord {
  ok: false;
  id: string;
  message: string;
}

export type Listed<T> = { ok: true; record: T } | InvalidAdminRecord;

function mapDbError(error: QueryError): ContentAdminError {
  if (error.code === "23505") {
    return new ContentAdminError("A record with that web address already exists.");
  }
  if (error.code === "23514" || error.message.includes("_check")) {
    return new ContentAdminError(
      "The database rejected this record. Check the status, date, and file paths."
    );
  }
  return new ContentAdminError("The database could not save that change.");
}

async function unwrap(result: PromiseLike<QueryResult>, missing?: string): Promise<unknown> {
  const { data, error } = await result;
  if (error) throw mapDbError(error);
  if (missing && (!Array.isArray(data) || data.length === 0)) {
    throw new ContentAdminError(missing);
  }
  return data;
}

function asRows(data: unknown): unknown[] {
  if (!Array.isArray(data)) throw new ContentAdminError("The database returned an unexpected result.");
  return data;
}

function updatedAt(row: Record<string, unknown>): string | null {
  return typeof row.updated_at === "string" ? row.updated_at : null;
}

function asRecord(value: object): Record<string, unknown> {
  return { ...value };
}

function record(row: unknown): Record<string, unknown> {
  return typeof row === "object" && row !== null && !Array.isArray(row)
    ? (row as Record<string, unknown>)
    : {};
}

function invalid(id: unknown, error: unknown): InvalidAdminRecord {
  const message =
    error instanceof ContentValidationError
      ? error.issues.join(" ")
      : "This row could not be read.";
  return { ok: false, id: typeof id === "string" ? id : "", message };
}

const EVENT_COLUMNS =
  "id, status, category, featured, event_date, gallery_collection, data, updated_at";

export function createContentAdminStore(client: ContentAdminDatabase) {
  return {
    async listEvents(): Promise<Listed<AdminEvent>[]> {
      const data = asRows(await unwrap(client.from("events").select(EVENT_COLUMNS).order("event_date", { ascending: false })));
      return data.map((row) => {
        const raw = record(row);
        try {
          const parsed = parseEventRow(row, "admin.events");
          return {
            ok: true as const,
            record: {
              event: parsed.event,
              eventDate: typeof raw.event_date === "string" ? raw.event_date : null,
              galleryCollection: parsed.galleryCollection,
              updatedAt: updatedAt(raw),
            },
          };
        } catch (error) {
          return invalid(raw.id, error);
        }
      });
    },

    async getEvent(id: string): Promise<Listed<AdminEvent> | null> {
      const { data, error } = await client.from("events").select(EVENT_COLUMNS).eq("id", id).maybeSingle();
      if (error) throw mapDbError(error);
      if (!data) return null;
      const raw = record(data);
      try {
        const parsed = parseEventRow(data, "admin.events");
        return {
          ok: true,
          record: {
            event: parsed.event,
            eventDate: typeof raw.event_date === "string" ? raw.event_date : null,
            galleryCollection: parsed.galleryCollection,
            updatedAt: updatedAt(raw),
          },
        };
      } catch (caught) {
        return invalid(raw.id || id, caught);
      }
    },

    async insertEvent(row: object): Promise<void> {
      await unwrap(client.from("events").insert(asRecord(row)).select("id"), "The event was not created.");
    },

    async updateEvent(id: string, row: object): Promise<void> {
      await unwrap(
        client.from("events").update(asRecord(row)).eq("id", id).select("id"),
        "That event could not be found."
      );
    },

    async deleteEvent(id: string): Promise<void> {
      const existing = await client
        .from("events")
        .select("id, gallery_collection")
        .eq("id", id)
        .maybeSingle();
      if (existing.error) throw mapDbError(existing.error);
      if (!existing.data) throw new ContentAdminError("That event could not be found.");
      const collection = record(existing.data).gallery_collection;
      await unwrap(client.from("events").delete().eq("id", id).select("id"), "That event could not be found.");
      if (typeof collection === "string" && collection.startsWith("event:")) {
        const remaining = asRows(
          await unwrap(
            client.from("events").select("id").eq("gallery_collection", collection)
          )
        );
        if (remaining.length === 0) {
          const removed = await client
            .from("gallery_items")
            .delete()
            .eq("collection_key", collection)
            .select("collection_key");
          if (removed.error) throw mapDbError(removed.error);
        }
      }
    },

    async listBlogs(): Promise<Listed<AdminBlog>[]> {
      const data = asRows(
        await unwrap(
          client
            .from("blog_posts")
            .select("slug, status, published_at, data, updated_at")
            .order("published_at", { ascending: false })
        )
      );
      return data.map((row) => {
        const raw = record(row);
        try {
          return {
            ok: true as const,
            record: { post: parseBlogRow(row, "admin.blog_posts"), updatedAt: updatedAt(raw) },
          };
        } catch (error) {
          return invalid(raw.slug, error);
        }
      });
    },

    async getBlog(slug: string): Promise<Listed<AdminBlog> | null> {
      const { data, error } = await client
        .from("blog_posts")
        .select("slug, status, published_at, data, updated_at")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw mapDbError(error);
      if (!data) return null;
      try {
        return { ok: true, record: { post: parseBlogRow(data, "admin.blog_posts"), updatedAt: updatedAt(record(data)) } };
      } catch (caught) {
        return invalid(slug, caught);
      }
    },

    async insertBlog(row: object): Promise<void> {
      await unwrap(client.from("blog_posts").insert(asRecord(row)).select("slug"), "The post was not created.");
    },

    async updateBlog(slug: string, row: object): Promise<void> {
      await unwrap(
        client.from("blog_posts").update(asRecord(row)).eq("slug", slug).select("slug"),
        "That post could not be found."
      );
    },

    async deleteBlog(slug: string): Promise<void> {
      await unwrap(
        client.from("blog_posts").delete().eq("slug", slug).select("slug"),
        "That post could not be found."
      );
    },

    async listJournal(): Promise<Listed<AdminJournal>[]> {
      const data = asRows(
        await unwrap(
          client
            .from("journal_entries")
            .select("slug, status, category, published_at, title, cover_image_href, short_summary, long_summary, pdf_href, updated_at")
            .order("published_at", { ascending: false })
        )
      );
      return data.map((row) => {
        const raw = record(row);
        try {
          return {
            ok: true as const,
            record: { entry: parseJournalRow(row, "admin.journal_entries"), updatedAt: updatedAt(raw) },
          };
        } catch (error) {
          return invalid(raw.slug, error);
        }
      });
    },

    async getJournal(slug: string): Promise<Listed<AdminJournal> | null> {
      const { data, error } = await client
        .from("journal_entries")
        .select("slug, status, category, published_at, title, cover_image_href, short_summary, long_summary, pdf_href, updated_at")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw mapDbError(error);
      if (!data) return null;
      try {
        return {
          ok: true,
          record: { entry: parseJournalRow(data, "admin.journal_entries"), updatedAt: updatedAt(record(data)) },
        };
      } catch (caught) {
        return invalid(slug, caught);
      }
    },

    async insertJournal(row: object): Promise<void> {
      await unwrap(client.from("journal_entries").insert(asRecord(row)).select("slug"), "The journal entry was not created.");
    },

    async updateJournal(slug: string, row: object): Promise<void> {
      await unwrap(
        client.from("journal_entries").update(asRecord(row)).eq("slug", slug).select("slug"),
        "That journal entry could not be found."
      );
    },

    async deleteJournal(slug: string): Promise<void> {
      await unwrap(
        client.from("journal_entries").delete().eq("slug", slug).select("slug"),
        "That journal entry could not be found."
      );
    },

    async listShowcases(): Promise<Listed<AdminShowcase>[]> {
      const data = asRows(
        await unwrap(
          client.from("showcases").select("id, status, published_at, sort_order, data, updated_at").order("sort_order", { ascending: true })
        )
      );
      return data.map((row) => {
        const raw = record(row);
        try {
          return {
            ok: true as const,
            record: {
              showcase: parseShowcaseRow(row, "admin.showcases"),
              sortOrder: typeof raw.sort_order === "number" ? raw.sort_order : 0,
              updatedAt: updatedAt(raw),
            },
          };
        } catch (error) {
          return invalid(raw.id, error);
        }
      });
    },

    async getShowcase(id: string): Promise<Listed<AdminShowcase> | null> {
      const { data, error } = await client
        .from("showcases")
        .select("id, status, published_at, sort_order, data, updated_at")
        .eq("id", id)
        .maybeSingle();
      if (error) throw mapDbError(error);
      if (!data) return null;
      const raw = record(data);
      try {
        return {
          ok: true,
          record: {
            showcase: parseShowcaseRow(data, "admin.showcases"),
            sortOrder: typeof raw.sort_order === "number" ? raw.sort_order : 0,
            updatedAt: updatedAt(raw),
          },
        };
      } catch (caught) {
        return invalid(id, caught);
      }
    },

    async insertShowcase(row: object): Promise<void> {
      await unwrap(client.from("showcases").insert(asRecord(row)).select("id"), "The spotlight was not created.");
    },

    async updateShowcase(id: string, row: object): Promise<void> {
      await unwrap(
        client.from("showcases").update(asRecord(row)).eq("id", id).select("id"),
        "That spotlight could not be found."
      );
    },

    async deleteShowcase(id: string): Promise<void> {
      await unwrap(
        client.from("showcases").delete().eq("id", id).select("id"),
        "That spotlight could not be found."
      );
    },

    async listGallery(): Promise<Listed<AdminGalleryItem>[]> {
      const data = asRows(
        await unwrap(
          client
            .from("gallery_items")
            .select("collection_key, sort_order, data, updated_at")
            .order("sort_order", { ascending: true })
        )
      );
      return data.map((row) => {
        const raw = record(row);
        const sortOrder = typeof raw.sort_order === "number" ? raw.sort_order : 0;
        try {
          const parsed = parseGalleryRow(row, "admin.gallery_items");
          return {
            ok: true as const,
            record: {
              collectionKey: parsed.collectionKey,
              sortOrder,
              item: parsed.item,
              updatedAt: updatedAt(raw),
            },
          };
        } catch (error) {
          const id =
            typeof raw.collection_key === "string" ? `${raw.collection_key}:${sortOrder}` : "";
          return invalid(id, error);
        }
      });
    },

    async getGalleryItem(collectionKey: string, sortOrder: number): Promise<Listed<AdminGalleryItem> | null> {
      const { data, error } = await client
        .from("gallery_items")
        .select("collection_key, sort_order, data, updated_at")
        .eq("collection_key", collectionKey)
        .eq("sort_order", sortOrder)
        .maybeSingle();
      if (error) throw mapDbError(error);
      if (!data) return null;
      try {
        const parsed = parseGalleryRow(data, "admin.gallery_items");
        return {
          ok: true,
          record: {
            collectionKey: parsed.collectionKey,
            sortOrder,
            item: parsed.item,
            updatedAt: updatedAt(record(data)),
          },
        };
      } catch (caught) {
        return invalid(`${collectionKey}:${sortOrder}`, caught);
      }
    },

    async insertGallery(row: object): Promise<void> {
      await unwrap(
        client.from("gallery_items").insert(asRecord(row)).select("collection_key"),
        "The photo was not created."
      );
    },

    async updateGallery(
      collectionKey: string,
      sortOrder: number,
      row: object
    ): Promise<void> {
      const record = asRecord(row);
      const nextCollection = String(record.collection_key);
      const nextOrder = Number(record.sort_order);
      const moved = nextCollection !== collectionKey || nextOrder !== sortOrder;
      if (!moved) {
        await unwrap(
          client
            .from("gallery_items")
            .update({ data: record.data })
            .eq("collection_key", collectionKey)
            .eq("sort_order", sortOrder)
            .select("collection_key"),
          "That photo could not be found."
        );
        return;
      }
      await unwrap(
        client.from("gallery_items").insert(record).select("collection_key"),
        "The photo was not moved."
      );
      await unwrap(
        client
          .from("gallery_items")
          .delete()
          .eq("collection_key", collectionKey)
          .eq("sort_order", sortOrder)
          .select("collection_key"),
        "The original photo could not be removed after the move."
      );
    },

    async deleteGallery(collectionKey: string, sortOrder: number): Promise<void> {
      await unwrap(
        client
          .from("gallery_items")
          .delete()
          .eq("collection_key", collectionKey)
          .eq("sort_order", sortOrder)
          .select("collection_key"),
        "That photo could not be found."
      );
    },

    async getSiteDocument(key: SiteDocumentKey): Promise<
      | { ok: true; value: unknown; updatedAt: string | null }
      | { ok: false; message: string }
      | null
    > {
      const { data, error } = await client
        .from("site_documents")
        .select("key, data, updated_at")
        .eq("key", key)
        .maybeSingle();
      if (error) throw mapDbError(error);
      if (!data) return null;
      try {
        return {
          ok: true,
          value: parseSiteDocument(key, parseSiteDocumentRow(data, `admin.site_documents.${key}`)),
          updatedAt: updatedAt(record(data)),
        };
      } catch (caught) {
        return {
          ok: false,
          message:
            caught instanceof ContentValidationError
              ? caught.issues.join(" ")
              : "This document could not be read.",
        };
      }
    },

    async saveSiteDocument(key: SiteDocumentKey, value: unknown): Promise<void> {
      const existing = await client.from("site_documents").select("key").eq("key", key).maybeSingle();
      if (existing.error) throw mapDbError(existing.error);
      if (existing.data) {
        await unwrap(
          client.from("site_documents").update({ data: value }).eq("key", key).select("key"),
          "That site document could not be found."
        );
        return;
      }
      await unwrap(
        client.from("site_documents").insert({ key, data: value }).select("key"),
        "The site document was not created."
      );
    },
  };
}

function parseSiteDocument(key: SiteDocumentKey, value: unknown): unknown {
  switch (key) {
    case "club_info":
      return parseClubInfo(value, "admin.site_documents.club_info");
    case "stats":
      return parseStats(value, "admin.site_documents.stats");
    case "leadership":
      return parseLeadership(value, "admin.site_documents.leadership");
    case "mission_pillars":
      return parseMissionPillars(value, "admin.site_documents.mission_pillars");
    case "future_support_areas":
      return parseSupportAreas(value, "admin.site_documents.future_support_areas");
    default: {
      const unreachable: never = key;
      return unreachable;
    }
  }
}

export type ContentAdminStore = ReturnType<typeof createContentAdminStore>;

export type { BlogPost, Event, GalleryItem, JournalEntry, LeadershipMember, MissionPillar, Showcase, SiteStat, StoredClubInfo, SupportArea };
