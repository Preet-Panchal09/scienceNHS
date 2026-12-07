const MIN_PATH_LENGTH = 20;
const MAX_PATH_LENGTH = 80;
const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_LENGTH = 256;
const MIN_SESSION_SECRET_BYTES = 32;

/**
 * Top-level public routes. A desk path must not use one of these names, or the
 * public page would shadow it.
 */
const RESERVED_SEGMENTS = new Set([
  "about",
  "admin",
  "api",
  "blogs",
  "dashboard",
  "donate",
  "events",
  "favicon.ico",
  "journal",
  "journals",
  "legal",
  "login",
  "newsletter",
  "photos",
  "public",
  "robots.txt",
  "showcases",
  "sitemap.xml",
  "wp-admin",
]);

const PATH_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface AdminConfig {
  pathSegment: string;
  password: string;
  sessionSecret: string;
}

export function isValidAdminPath(segment: string): boolean {
  return (
    segment.length >= MIN_PATH_LENGTH &&
    segment.length <= MAX_PATH_LENGTH &&
    PATH_PATTERN.test(segment) &&
    !RESERVED_SEGMENTS.has(segment)
  );
}

function envValue(env: Record<string, string | undefined>, name: string): string | undefined {
  return env[name];
}

export function readAdminPath(
  env: Record<string, string | undefined> = process.env
): string | null {
  const segment = envValue(env, "ADMIN_DASHBOARD_PATH")?.trim() ?? "";
  return isValidAdminPath(segment) ? segment : null;
}

export function readAdminConfig(
  env: Record<string, string | undefined> = process.env
): AdminConfig | null {
  const pathSegment = readAdminPath(env);
  const password = envValue(env, "ADMIN_PASSWORD") ?? "";
  const sessionSecret = envValue(env, "ADMIN_SESSION_SECRET") ?? "";
  if (!pathSegment) return null;
  if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    return null;
  }
  if (Buffer.byteLength(sessionSecret, "utf8") < MIN_SESSION_SECRET_BYTES) return null;
  return { pathSegment, password, sessionSecret };
}

export function requestMatchesDesk(pathname: string, segment: string): boolean {
  return pathname === `/${segment}` || pathname.startsWith(`/${segment}/`);
}
