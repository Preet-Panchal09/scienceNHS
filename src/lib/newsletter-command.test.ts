import assert from "node:assert/strict";
import test from "node:test";
import { requestNewsletterDraft } from "./newsletter-command.ts";

test("manual newsletter command makes an authenticated POST to the draft endpoint", async () => {
  let requestedUrl = "";
  let requestedInit: RequestInit | undefined;
  const result = await requestNewsletterDraft(
    "https://www.centergrovesciencenhs.org",
    "test-secret",
    async (url, init) => {
      requestedUrl = url;
      requestedInit = init;
      return Response.json({
        issue: "2026-08",
        broadcastId: "broadcast-123",
        created: true,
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
  });
  assert.equal(result.created, true);
  assert.equal(result.status, "draft");
});

test("manual newsletter command reports protected endpoint errors", async () => {
  await assert.rejects(
    requestNewsletterDraft(
      "https://www.centergrovesciencenhs.org",
      "wrong-secret",
      async () => Response.json({ error: "Unauthorized" }, { status: 401 })
    ),
    /Unauthorized/
  );
});
