import assert from "node:assert/strict";
import test from "node:test";
import {
  ensureNewsletterBroadcastDraft,
  sendNewsletterWelcomeEmail,
  upsertNewsletterContact,
  type ResendMarketingConfig,
} from "./resend-marketing.ts";

const config: ResendMarketingConfig = {
  apiKey: "re_test",
  segmentId: "78261eea-8f8b-4381-83c6-79fa7120f1cf",
};

function json(data: unknown, status = 200): Response {
  return Response.json(data, { status });
}

test("new newsletter subscribers are created directly in the Resend segment", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return calls.length === 1 ? json({ name: "not_found" }, 404) : json({ id: "contact_1" }, 201);
  };

  await upsertNewsletterContact("student@example.org", config, fetcher);

  assert.equal(calls.length, 2);
  assert.equal(calls[0].init?.method, "GET");
  assert.equal(calls[1].input, "https://api.resend.com/contacts");
  assert.deepEqual(JSON.parse(String(calls[1].init?.body)), {
    email: "student@example.org",
    unsubscribed: false,
    segments: [{ id: config.segmentId }],
  });
});

test("returning subscribers are reactivated and restored to the segment", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return json({ id: "contact_1" });
  };

  await upsertNewsletterContact("student@example.org", config, fetcher);

  assert.deepEqual(calls.map((call) => call.init?.method), ["GET", "PATCH", "POST"]);
  assert.match(calls[2].input, /\/contacts\/student%40example\.org\/segments\//);
});

test("a signup sends a single-opt-in welcome email without a confirmation link", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return json({ id: "email_1" });
  };

  const emailId = await sendNewsletterWelcomeEmail(
    {
      to: "Student@Example.org",
      from: "Center Grove Science NHS <newsletter@news.centergrovesciencenhs.org>",
      siteOrigin: "https://www.centergrovesciencenhs.org",
    },
    config,
    fetcher
  );

  assert.equal(emailId, "email_1");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].input, "https://api.resend.com/emails");
  assert.equal(calls[0].init?.method, "POST");

  const body = JSON.parse(String(calls[0].init?.body));
  assert.equal(body.to, "Student@Example.org");
  assert.match(body.subject, /signed up/i);
  assert.match(body.html, /No further action is needed/i);
  assert.doesNotMatch(body.html, /confirm your email/i);
  assert.match(body.text, /centergrovesciencenhs\.org/);

  const requestHeaders = new Headers(calls[0].init?.headers);
  const idempotencyKey = requestHeaders.get("idempotency-key") ?? "";
  assert.match(idempotencyKey, /^newsletter-welcome-[a-f0-9]{40}$/);
  assert.doesNotMatch(idempotencyKey, /student@example\.org/i);
});

test("an existing monthly broadcast prevents duplicate drafts", async () => {
  let calls = 0;
  const fetcher = async () => {
    calls += 1;
    return json({
      data: [
        {
          id: "broadcast_1",
          name: "Center Grove Science NHS newsletter · 2026-07",
          segment_id: config.segmentId,
          status: "draft",
        },
      ],
    });
  };

  const result = await ensureNewsletterBroadcastDraft(
    {
      name: "Center Grove Science NHS newsletter · 2026-07",
      from: "Science NHS <newsletter@example.org>",
      subject: "July at Science NHS",
      html: "<p>July</p>",
      text: "July",
    },
    config,
    fetcher
  );

  assert.equal(calls, 1);
  assert.deepEqual(result, { id: "broadcast_1", created: false, status: "draft" });
});

test("a new monthly broadcast is created as a draft, never sent", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return calls.length === 1 ? json({ data: [] }) : json({ id: "broadcast_2" }, 201);
  };

  const result = await ensureNewsletterBroadcastDraft(
    {
      name: "Center Grove Science NHS newsletter · 2026-07",
      from: "Science NHS <newsletter@example.org>",
      subject: "July at Science NHS",
      html: "<p>July</p>",
      text: "July",
    },
    config,
    fetcher
  );

  const body = JSON.parse(String(calls[1].init?.body));
  assert.equal(calls[1].input, "https://api.resend.com/broadcasts");
  assert.equal(calls[1].init?.method, "POST");
  assert.equal(body.segment_id, config.segmentId);
  assert.equal("send" in body, false);
  assert.deepEqual(result, { id: "broadcast_2", created: true, status: "draft" });
});
