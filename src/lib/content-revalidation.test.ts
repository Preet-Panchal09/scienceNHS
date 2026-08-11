import assert from "node:assert/strict";
import test from "node:test";
import {
  contentTagsForWebhook,
  createContentRevalidationHandler,
} from "./content-revalidation.ts";

const SECRET = "a-secure-content-webhook-secret-32";

function payload(
  table: string,
  record: Record<string, unknown> | null = { id: "row-1" },
  oldRecord: Record<string, unknown> | null = null
) {
  return {
    type: "UPDATE",
    table,
    schema: "public",
    record,
    old_record: oldRecord,
  };
}

function request(
  body: unknown,
  options: { secret?: string; contentType?: string } = {}
) {
  return new Request(
    "https://www.centergrovesciencenhs.org/api/content/revalidate",
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${options.secret ?? SECRET}`,
        "content-type": options.contentType ?? "application/json",
      },
      body: JSON.stringify(body),
    }
  );
}

test("maps Supabase content tables to precise cache tags", () => {
  assert.deepEqual(contentTagsForWebhook(payload("events")), {
    tags: ["events"],
  });
  assert.deepEqual(contentTagsForWebhook(payload("blog_posts")), {
    tags: ["blogs"],
  });
  assert.deepEqual(contentTagsForWebhook(payload("journal_entries")), {
    tags: ["journal"],
  });
  assert.deepEqual(contentTagsForWebhook(payload("showcases")), {
    tags: ["showcases"],
  });
});

test("targets current and previous gallery collections", () => {
  assert.deepEqual(
    contentTagsForWebhook(
      payload(
        "gallery_items",
        { collection_key: "event:science-night" },
        { collection_key: "home" }
      )
    ),
    { tags: ["events", "gallery-home"] }
  );
  assert.deepEqual(
    contentTagsForWebhook(payload("gallery_items", { collection_key: "about" })),
    { tags: ["gallery-about"] }
  );
});

test("targets an individual site document and falls back safely", () => {
  assert.deepEqual(
    contentTagsForWebhook(payload("site_documents", { key: "stats" })),
    { tags: ["site-document:stats"] }
  );
  assert.deepEqual(
    contentTagsForWebhook(payload("site_documents", null, null)),
    { tags: ["site-documents"] }
  );
});

test("authenticated webhook revalidates each mapped tag", async () => {
  const tags: string[] = [];
  const handler = createContentRevalidationHandler({
    secret: SECRET,
    revalidate: (tag) => tags.push(tag),
  });

  const response = await handler(
    request(payload("gallery_items", { collection_key: "home" }))
  );

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { revalidated: true, tagCount: 1 });
  assert.deepEqual(tags, ["gallery-home"]);
  assert.equal(response.headers.get("cache-control"), "private, no-store");
});

test("webhook rejects unauthorized and malformed requests without revalidation", async (t) => {
  const tags: string[] = [];
  const handler = createContentRevalidationHandler({
    secret: SECRET,
    revalidate: (tag) => tags.push(tag),
  });

  await t.test("wrong secret", async () => {
    const response = await handler(
      request(payload("events"), { secret: "wrong-secret" })
    );
    assert.equal(response.status, 401);
  });

  await t.test("unsupported table", async () => {
    const response = await handler(request(payload("private_notes")));
    assert.equal(response.status, 422);
  });

  await t.test("wrong content type", async () => {
    const response = await handler(
      request(payload("events"), { contentType: "text/plain" })
    );
    assert.equal(response.status, 415);
  });

  assert.deepEqual(tags, []);
});

test("webhook fails closed when its secret is not configured", async () => {
  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    const handler = createContentRevalidationHandler({
      secret: undefined,
      revalidate: () => assert.fail("must not revalidate"),
    });
    const response = await handler(request(payload("events")));
    assert.equal(response.status, 503);
  } finally {
    console.error = originalConsoleError;
  }
});
