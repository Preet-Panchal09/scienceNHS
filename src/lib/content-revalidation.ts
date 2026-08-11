import { createHash, timingSafeEqual } from "node:crypto";

const MAX_WEBHOOK_BODY_BYTES = 32_768;
const MINIMUM_SECRET_LENGTH = 32;
const MUTATION_TYPES = new Set(["INSERT", "UPDATE", "DELETE"]);
const CONTENT_TABLES = new Set([
  "events",
  "blog_posts",
  "journal_entries",
  "showcases",
  "gallery_items",
  "site_documents",
]);

type JsonObject = Record<string, unknown>;

export interface ContentRevalidationDependencies {
  secret: string | undefined;
  revalidate(tag: string): void;
}

interface SupabaseWebhookPayload {
  schema: "public";
  table: string;
  type: "INSERT" | "UPDATE" | "DELETE";
  record: JsonObject | null;
  oldRecord: JsonObject | null;
}

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePayload(value: unknown): SupabaseWebhookPayload | null {
  if (!isObject(value)) return null;

  const schema = value.schema;
  const table = value.table;
  const type = value.type;
  const record = value.record;
  const oldRecord = value.old_record;

  if (
    schema !== "public" ||
    typeof table !== "string" ||
    typeof type !== "string" ||
    !MUTATION_TYPES.has(type) ||
    (record !== null && record !== undefined && !isObject(record)) ||
    (oldRecord !== null && oldRecord !== undefined && !isObject(oldRecord))
  ) {
    return null;
  }

  return {
    schema,
    table,
    type: type as SupabaseWebhookPayload["type"],
    record: isObject(record) ? record : null,
    oldRecord: isObject(oldRecord) ? oldRecord : null,
  };
}

function stringField(row: JsonObject | null, field: string): string | null {
  const value = row?.[field];
  return typeof value === "string" && value.length > 0 ? value : null;
}

function galleryTags(payload: SupabaseWebhookPayload): string[] {
  const collectionKeys = new Set(
    [
      stringField(payload.record, "collection_key"),
      stringField(payload.oldRecord, "collection_key"),
    ].filter((key): key is string => key !== null)
  );

  if (collectionKeys.size === 0) return ["galleries"];

  const tags = new Set<string>();
  for (const key of collectionKeys) {
    if (key === "home") tags.add("gallery-home");
    else if (key === "about") tags.add("gallery-about");
    else if (key.startsWith("event:")) tags.add("events");
    else tags.add("galleries");
  }
  return [...tags];
}

function siteDocumentTags(payload: SupabaseWebhookPayload): string[] {
  const keys = new Set(
    [stringField(payload.record, "key"), stringField(payload.oldRecord, "key")].filter(
      (key): key is string => key !== null
    )
  );
  return keys.size > 0
    ? [...keys].map((key) => `site-document:${key}`)
    : ["site-documents"];
}

export function contentTagsForWebhook(
  value: unknown
): { tags: string[] } | { error: "invalid-payload" | "unsupported-table" } {
  const payload = parsePayload(value);
  if (!payload) return { error: "invalid-payload" };
  if (!CONTENT_TABLES.has(payload.table)) return { error: "unsupported-table" };

  switch (payload.table) {
    case "events":
      return { tags: ["events"] };
    case "blog_posts":
      return { tags: ["blogs"] };
    case "journal_entries":
      return { tags: ["journal"] };
    case "showcases":
      return { tags: ["showcases"] };
    case "gallery_items":
      return { tags: galleryTags(payload) };
    case "site_documents":
      return { tags: siteDocumentTags(payload) };
    default:
      return { error: "unsupported-table" };
  }
}

function hasValidSecret(request: Request, secret: string): boolean {
  const authorization = request.headers.get("authorization") ?? "";
  const expected = `Bearer ${secret}`;
  const actualDigest = createHash("sha256").update(authorization).digest();
  const expectedDigest = createHash("sha256").update(expected).digest();
  return timingSafeEqual(actualDigest, expectedDigest);
}

function json(body: JsonObject, status: number): Response {
  return Response.json(body, {
    status,
    headers: { "cache-control": "private, no-store" },
  });
}

async function readJson(request: Request): Promise<
  | { value: unknown }
  | { error: "invalid" | "too-large" | "unsupported-media-type" }
> {
  if (
    request.headers.get("content-type")?.split(";", 1)[0].toLowerCase() !==
    "application/json"
  ) {
    return { error: "unsupported-media-type" };
  }

  const declaredLength = Number(request.headers.get("content-length"));
  if (
    Number.isFinite(declaredLength) &&
    declaredLength > MAX_WEBHOOK_BODY_BYTES
  ) {
    return { error: "too-large" };
  }

  const body = await request.text();
  if (Buffer.byteLength(body, "utf8") > MAX_WEBHOOK_BODY_BYTES) {
    return { error: "too-large" };
  }

  try {
    return { value: JSON.parse(body) as unknown };
  } catch {
    return { error: "invalid" };
  }
}

export function createContentRevalidationHandler(
  dependencies: ContentRevalidationDependencies
) {
  return async function POST(request: Request): Promise<Response> {
    const secret = dependencies.secret;
    if (!secret || secret.length < MINIMUM_SECRET_LENGTH) {
      console.error(
        "Content revalidation is missing a sufficiently long webhook secret."
      );
      return json({ message: "Content revalidation is not configured." }, 503);
    }

    if (!hasValidSecret(request, secret)) {
      return json({ message: "Unauthorized." }, 401);
    }

    const body = await readJson(request);
    if ("error" in body) {
      if (body.error === "too-large") {
        return json({ message: "Webhook body is too large." }, 413);
      }
      if (body.error === "unsupported-media-type") {
        return json({ message: "Webhook must use JSON." }, 415);
      }
      return json({ message: "Webhook payload is not valid JSON." }, 400);
    }

    const result = contentTagsForWebhook(body.value);
    if ("error" in result) {
      return result.error === "unsupported-table"
        ? json({ message: "Webhook table is not supported." }, 422)
        : json({ message: "Webhook payload is invalid." }, 400);
    }

    try {
      for (const tag of result.tags) dependencies.revalidate(tag);
    } catch (error) {
      console.error("Content cache revalidation failed", error);
      return json({ message: "Content revalidation failed." }, 500);
    }

    return json(
      { revalidated: true, tagCount: result.tags.length },
      200
    );
  };
}
