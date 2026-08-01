import { randomUUID } from "node:crypto";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ message: "This request could not be accepted." }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as
    | { email?: unknown; website?: unknown }
    | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (body?.website) {
    return Response.json({ message: "You’re on the list. Look for the next monthly edition." });
  }
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const { error } = await getSupabaseAdminClient().from("newsletter_subscribers").upsert(
    {
      email,
      status: "active",
      unsubscribe_token: randomUUID(),
      subscribed_at: new Date().toISOString(),
      unsubscribed_at: null,
    },
    { onConflict: "email" }
  );

  if (error) {
    console.error("Newsletter subscription failed", error.message);
    return Response.json(
      { message: "We couldn’t add you just now. Please try again." },
      { status: 503 }
    );
  }

  return Response.json({ message: "You’re on the list. Look for the next monthly edition." });
}
