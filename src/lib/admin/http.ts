import { readAdminConfig, requestMatchesDesk } from "./config.ts";

export function contentDeskResponseHeaders(
  pathname: string,
  env: Record<string, string | undefined> = process.env
): Record<string, string> | null {
  const config = readAdminConfig(env);
  if (!config || !requestMatchesDesk(pathname, config.pathSegment)) return null;
  return {
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "Cache-Control": "private, no-store",
  };
}
