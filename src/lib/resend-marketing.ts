import { createHash } from "node:crypto";

const RESEND_API_ORIGIN = "https://api.resend.com";

export interface ResendMarketingConfig {
  apiKey: string;
  segmentId: string;
}

export interface NewsletterBroadcastDraft {
  name: string;
  from: string;
  subject: string;
  html: string;
  text: string;
}

export interface NewsletterBroadcastResult {
  id: string;
  created: boolean;
  status: string;
}

export interface NewsletterWelcomeEmail {
  to: string;
  from: string;
  siteOrigin: string;
}

type Fetcher = (input: string, init?: RequestInit) => Promise<Response>;

interface ResendErrorBody {
  message?: string;
  name?: string;
}

interface BroadcastSummary {
  id: string;
  name?: string;
  segment_id?: string;
  status?: string;
}

function headers(config: ResendMarketingConfig): HeadersInit {
  return {
    accept: "application/json",
    authorization: `Bearer ${config.apiKey}`,
    "content-type": "application/json",
  };
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function welcomeIdempotencyKey(email: string): string {
  const emailHash = createHash("sha256")
    .update(email.trim().toLowerCase())
    .digest("hex")
    .slice(0, 40);
  return `newsletter-welcome-${emailHash}`;
}

async function errorMessage(response: Response): Promise<string> {
  const body = (await response.json().catch(() => null)) as ResendErrorBody | null;
  return body?.message ?? body?.name ?? `HTTP ${response.status}`;
}

async function requireSuccess(response: Response, action: string): Promise<void> {
  if (response.ok) return;
  throw new Error(`${action}: ${await errorMessage(response)}`);
}

export async function upsertNewsletterContact(
  email: string,
  config: ResendMarketingConfig,
  fetcher: Fetcher = fetch
): Promise<void> {
  const contactPath = `/contacts/${encodeURIComponent(email)}`;
  const contact = await fetcher(`${RESEND_API_ORIGIN}${contactPath}`, {
    method: "GET",
    headers: headers(config),
  });

  if (contact.status === 404) {
    const created = await fetcher(`${RESEND_API_ORIGIN}/contacts`, {
      method: "POST",
      headers: headers(config),
      body: JSON.stringify({
        email,
        unsubscribed: false,
        segments: [{ id: config.segmentId }],
      }),
    });
    await requireSuccess(created, "Resend could not create the newsletter contact");
    return;
  }

  await requireSuccess(contact, "Resend could not look up the newsletter contact");

  const reactivated = await fetcher(`${RESEND_API_ORIGIN}${contactPath}`, {
    method: "PATCH",
    headers: headers(config),
    body: JSON.stringify({ unsubscribed: false }),
  });
  await requireSuccess(reactivated, "Resend could not reactivate the newsletter contact");

  const addedToSegment = await fetcher(
    `${RESEND_API_ORIGIN}${contactPath}/segments/${encodeURIComponent(config.segmentId)}`,
    {
      method: "POST",
      headers: headers(config),
    }
  );
  await requireSuccess(addedToSegment, "Resend could not add the contact to the newsletter segment");
}

export async function sendNewsletterWelcomeEmail(
  message: NewsletterWelcomeEmail,
  config: ResendMarketingConfig,
  fetcher: Fetcher = fetch
): Promise<string> {
  const websiteUrl = new URL(message.siteOrigin).origin;
  const safeWebsiteUrl = escapeHtml(websiteUrl);
  const sent = await fetcher(`${RESEND_API_ORIGIN}/emails`, {
    method: "POST",
    headers: {
      ...headers(config),
      "idempotency-key": welcomeIdempotencyKey(message.to),
    },
    body: JSON.stringify({
      from: message.from,
      to: message.to,
      subject: "You’re signed up for the Science NHS newsletter",
      html: `<!doctype html><html><body style="margin:0;background:#f2ece7"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2ece7"><tr><td align="center" style="padding:28px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fffaf5;border:1px solid #ddd2cc"><tr><td style="padding:38px 36px 34px;border-top:5px solid #b12232"><p style="margin:0 0 12px;font:600 11px/1.3 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#b12232">Center Grove Science NHS</p><h1 style="margin:0;font:700 38px/1.08 Georgia,serif;color:#2b2321">You’re signed up.</h1><p style="margin:18px 0 0;font:16px/1.65 Arial,sans-serif;color:#655b57">Thanks for joining our newsletter. No further action is needed. We’ll send chapter stories, events, and highlights to this email address.</p><p style="margin:24px 0 0"><a href="${safeWebsiteUrl}" style="display:inline-block;padding:12px 18px;background:#b12232;color:#fffaf5;font:700 14px/1 Arial,sans-serif;text-decoration:none">Visit the Science NHS website</a></p></td></tr><tr><td style="padding:22px 36px;background:#2b2321;color:#f9f1eb"><p style="margin:0;font:12px/1.55 Arial,sans-serif">You received this message because you signed up for the Center Grove Science NHS newsletter. You can unsubscribe from any newsletter edition.</p></td></tr></table></td></tr></table></body></html>`,
      text: [
        "YOU’RE SIGNED UP",
        "",
        "Thanks for joining the Center Grove Science NHS newsletter.",
        "No further action is needed. We’ll send chapter stories, events, and highlights to this email address.",
        "",
        `Visit the Science NHS website: ${websiteUrl}`,
        "",
        "You can unsubscribe from any newsletter edition.",
      ].join("\n"),
    }),
  });
  await requireSuccess(sent, "Resend could not send the newsletter welcome email");

  const sentBody = (await sent.json()) as { id?: string };
  if (!sentBody.id) throw new Error("Resend sent the welcome email without returning its ID");
  return sentBody.id;
}

export async function ensureNewsletterBroadcastDraft(
  draft: NewsletterBroadcastDraft,
  config: ResendMarketingConfig,
  fetcher: Fetcher = fetch
): Promise<NewsletterBroadcastResult> {
  const listed = await fetcher(`${RESEND_API_ORIGIN}/broadcasts`, {
    method: "GET",
    headers: headers(config),
  });
  await requireSuccess(listed, "Resend could not list newsletter broadcasts");

  const listBody = (await listed.json()) as { data?: BroadcastSummary[] };
  const existing = (listBody.data ?? []).find(
    (broadcast) => broadcast.name === draft.name && broadcast.segment_id === config.segmentId
  );

  if (existing) {
    return {
      id: existing.id,
      created: false,
      status: existing.status ?? "unknown",
    };
  }

  const created = await fetcher(`${RESEND_API_ORIGIN}/broadcasts`, {
    method: "POST",
    headers: headers(config),
    body: JSON.stringify({
      segment_id: config.segmentId,
      name: draft.name,
      from: draft.from,
      subject: draft.subject,
      html: draft.html,
      text: draft.text,
    }),
  });
  await requireSuccess(created, "Resend could not create the newsletter draft");

  const createdBody = (await created.json()) as { id?: string };
  if (!createdBody.id) throw new Error("Resend created a draft without returning its ID");

  return { id: createdBody.id, created: true, status: "draft" };
}
