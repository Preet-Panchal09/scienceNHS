import assert from "node:assert/strict";
import test from "node:test";
import {
  activateNewsletterContactAfterConfirmation,
  ensureNewsletterBroadcastDraft,
  sendNewsletterConfirmationEmail,
  sendNewsletterWelcomeEmail,
  type ResendMarketingConfig,
} from "./resend-marketing.ts";

const config: ResendMarketingConfig = {
  apiKey: "re_test",
  segmentId: "78261eea-8f8b-4381-83c6-79fa7120f1cf",
};

function json(data: unknown, status = 200): Response {
  return Response.json(data, { status });
}

test("a confirmed new subscriber is created directly in the Resend segment", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return calls.length === 1 ? json({ name: "not_found" }, 404) : json({ id: "contact_1" }, 201);
  };

  await activateNewsletterContactAfterConfirmation("student@example.org", config, fetcher);

  assert.equal(calls.length, 2);
  assert.equal(calls[0].init?.method, "GET");
  assert.equal(calls[1].input, "https://api.resend.com/contacts");
  assert.deepEqual(JSON.parse(String(calls[1].init?.body)), {
    email: "student@example.org",
    unsubscribed: false,
    segments: [{ id: config.segmentId }],
  });
});

test("an explicitly confirmed returning subscriber is reactivated and restored", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return json({ id: "contact_1" });
  };

  await activateNewsletterContactAfterConfirmation("student@example.org", config, fetcher);

  assert.deepEqual(calls.map((call) => call.init?.method), ["GET", "PATCH", "POST"]);
  assert.match(calls[2].input, /\/contacts\/student%40example\.org\/segments\//);
});

test("a pending signup receives a confirmation email without changing contacts", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return json({ id: "email_confirmation" });
  };

  const emailId = await sendNewsletterConfirmationEmail(
    {
      to: "Student@Example.org",
      from: "Center Grove Science NHS <newsletter@news.centergrovesciencenhs.org>",
      confirmationUrl: "https://www.centergrovesciencenhs.org/api/newsletter/confirm?token=signed-token",
    },
    config,
    fetcher
  );

  assert.equal(emailId, "email_confirmation");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].input, "https://api.resend.com/emails");
  const body = JSON.parse(String(calls[0].init?.body));
  assert.match(body.subject, /confirm/i);
  assert.match(body.html, /Confirm newsletter signup/);
  assert.match(body.text, /signed-token/);
  assert.doesNotMatch(calls[0].input, /contacts/);

  const requestHeaders = new Headers(calls[0].init?.headers);
  assert.match(
    requestHeaders.get("idempotency-key") ?? "",
    /^newsletter-confirm-[a-f0-9]{40}$/
  );
});

test("a confirmed signup receives an idempotent welcome email", async () => {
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

test("an existing monthly draft is preserved by default", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return calls.length === 1
      ? json({
          data: [
            {
              id: "broadcast_1",
              name: "Center Grove Science NHS newsletter · 2026-07",
              segment_id: config.segmentId,
              status: "draft",
            },
          ],
        })
      : json({ object: "broadcast", id: "broadcast_1" });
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
    {},
    fetcher
  );

  assert.equal(calls.length, 1);
  assert.deepEqual(result, {
    id: "broadcast_1",
    created: false,
    updated: false,
    status: "draft",
    skippedReason: "existing-draft",
  });
});

test("an existing monthly draft is replaced only with explicit force", async () => {
  const calls: Array<{ input: string; init?: RequestInit }> = [];
  const fetcher = async (input: string, init?: RequestInit) => {
    calls.push({ input, init });
    return calls.length === 1
      ? json({
          data: [
            {
              id: "broadcast_1",
              name: "Center Grove Science NHS newsletter · 2026-07",
              segment_id: config.segmentId,
              status: "draft",
            },
          ],
        })
      : json({ object: "broadcast", id: "broadcast_1" });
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
    { force: true },
    fetcher
  );

  assert.equal(calls.length, 2);
  assert.equal(calls[1].input, "https://api.resend.com/broadcasts/broadcast_1");
  assert.equal(calls[1].init?.method, "PATCH");
  assert.deepEqual(JSON.parse(String(calls[1].init?.body)), {
    segment_id: config.segmentId,
    name: "Center Grove Science NHS newsletter · 2026-07",
    from: "Science NHS <newsletter@example.org>",
    subject: "July at Science NHS",
    html: "<p>July</p>",
    text: "July",
  });
  assert.deepEqual(result, {
    id: "broadcast_1",
    created: false,
    updated: true,
    status: "draft",
  });
});

test("a sent monthly broadcast is never changed", async () => {
  let calls = 0;
  const fetcher = async () => {
    calls += 1;
    return json({
      data: [
        {
          id: "broadcast_sent",
          name: "Center Grove Science NHS newsletter · 2026-07",
          segment_id: config.segmentId,
          status: "sent",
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
    { force: true },
    fetcher
  );

  assert.equal(calls, 1);
  assert.deepEqual(result, {
    id: "broadcast_sent",
    created: false,
    updated: false,
    status: "sent",
    skippedReason: "non-draft-status",
  });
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
    {},
    fetcher
  );

  const body = JSON.parse(String(calls[1].init?.body));
  assert.equal(calls[1].input, "https://api.resend.com/broadcasts");
  assert.equal(calls[1].init?.method, "POST");
  assert.equal(body.segment_id, config.segmentId);
  assert.equal("send" in body, false);
  assert.deepEqual(result, {
    id: "broadcast_2",
    created: true,
    updated: false,
    status: "draft",
  });
});
