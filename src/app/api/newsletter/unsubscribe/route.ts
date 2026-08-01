import { getSupabaseAdminClient } from "@/lib/supabase/server";

const TOKEN_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function page(title: string, message: string, token?: string): Response {
  const action = token
    ? `<form method="post"><input type="hidden" name="token" value="${token}"><button type="submit">Unsubscribe</button></form>`
    : "";
  return new Response(
    `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>${title}</title><body style="margin:0;background:#f2ece7;color:#2b2321;font:16px/1.6 Arial,sans-serif"><main style="max-width:560px;margin:12vh auto;padding:36px;background:#fffaf5;border-top:5px solid #b12232"><p style="font:600 11px ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#b12232">Center Grove Science NHS</p><h1 style="font:700 34px/1.1 Georgia,serif">${title}</h1><p>${message}</p>${action}<p><a href="/" style="color:#b12232">Return to the website</a></p></main><style>button{border:0;background:#b12232;color:white;padding:12px 18px;font-weight:700;cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid #b12232;outline-offset:3px}</style></body></html>`,
    { headers: { "content-type": "text/html; charset=utf-8" } }
  );
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  if (!TOKEN_PATTERN.test(token)) return page("Link not recognized", "This unsubscribe link is invalid or incomplete.");
  return page("Leave the monthly list?", "Confirm below and we’ll stop sending the monthly newsletter to this address.", token);
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let token = new URL(request.url).searchParams.get("token") ?? "";
  if (!token && contentType.includes("application/json")) {
    token = String(((await request.json().catch(() => ({}))) as { token?: unknown }).token ?? "");
  } else if (!token && (contentType.includes("form") || contentType.includes("urlencoded"))) {
    token = String((await request.formData()).get("token") ?? "");
  }

  if (!TOKEN_PATTERN.test(token)) return page("Link not recognized", "This unsubscribe link is invalid or incomplete.");

  const { error } = await getSupabaseAdminClient()
    .from("newsletter_subscribers")
    .update({ status: "unsubscribed", unsubscribed_at: new Date().toISOString() })
    .eq("unsubscribe_token", token);

  if (error) {
    console.error("Newsletter unsubscribe failed", error.message);
    return page("Please try again", "We couldn’t update your subscription just now.");
  }
  return page("You’re unsubscribed", "You won’t receive future monthly newsletters. You can rejoin from the website at any time.");
}
