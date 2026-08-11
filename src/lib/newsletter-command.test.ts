import assert from "node:assert/strict";
import test from "node:test";
import { requestNewsletterDraft } from "./newsletter-command.ts";

test("manual newsletter command makes an authenticated POST to the draft endpoint", async () => {
  let requestedUrl = "";
  let requestedInit: RequestInit | undefined;
  const result = await requestNewsletterDraft(
    "https://www.centergrovesciencenhs.org",
    "test-secret",
    {},
    async (url, init) => {
      requestedUrl = url;
      requestedInit = init;
      return Response.json({
        issue: "2026-08",
        broadcastId: "broadcast-123",
        created: true,
        updated: false,
        status: "draft",
      });
    }
  );

  assert.equal(
    requestedUrl,
    "https://www.centergrovesciencenhs.org/api/newsletter/draft"
  );
  assert.equal(requestedInit?.method, "POST");
  assert.deepEqual(requestedInit?.headers, {
    accept: "application/json",
    authorization: "Bearer test-secret",
    "content-type": "application/json",
  });
  assert.equal(requestedInit?.body, JSON.stringify({ force: false }));
  assert.equal(result.created, true);
  assert.equal(result.updated, false);
  assert.equal(result.status, "draft");
});

test("manual newsletter command reports protected endpoint errors", async () => {
  await assert.rejects(
    requestNewsletterDraft(
      "https://www.centergrovesciencenhs.org",
      "wrong-secret",
      {},
      async () => Response.json({ error: "Unauthorized" }, { status: 401 })
    ),
    /Unauthorized/
  );
});

test("manual newsletter command sends an explicit destructive refresh flag", async () => {
  let requestedInit: RequestInit | undefined;
  const result = await requestNewsletterDraft(
    "https://www.centergrovesciencenhs.org",
    "test-secret",
    { force: true },
    async (_url, init) => {
      requestedInit = init;
      return Response.json({
        issue: "2026-08",
        broadcastId: "broadcast-123",
        created: false,
        updated: true,
        status: "draft",
      });
    }
  );

  assert.equal(requestedInit?.body, JSON.stringify({ force: true }));
  assert.equal(result.updated, true);
});
