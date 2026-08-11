import { timingSafeEqual } from "node:crypto";
import { getSupabaseServiceRoleClient } from "@/lib/supabase/service-role";

function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET ?? "";
  const supplied = request.headers.get("authorization") ?? "";
  const expected = `Bearer ${secret}`;

  if (!secret || supplied.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(expected));
}

export async function GET(request: Request): Promise<Response> {
  if (!authorized(request)) {
    return new Response("Unauthorized", {
      status: 401,
      headers: { "cache-control": "private, no-store" },
    });
  }

  const { data, error } = await getSupabaseServiceRoleClient().rpc(
    "cleanup_newsletter_rate_limits"
  );
  if (error) {
    console.error("Newsletter privacy cleanup failed", error);
    return Response.json(
      { ok: false },
      { status: 503, headers: { "cache-control": "private, no-store" } }
    );
  }

  return Response.json(
    { ok: true, deleted: Number(data ?? 0) },
    { headers: { "cache-control": "private, no-store" } }
  );
}
