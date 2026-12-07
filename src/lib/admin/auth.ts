import "server-only";

import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getTrustedRequestIdentity } from "../rate-limit.ts";
import { readAdminConfig, type AdminConfig } from "./config.ts";
import { pathMatches } from "./path-match.ts";
import {
  loginAttemptDecision,
  loginIdentityKey,
  recordLoginFailure,
  recordLoginSuccess,
  waitForLoginFailure,
} from "./login-guard.ts";
import { passwordsMatch } from "./password.ts";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
  verifySessionToken,
} from "./session.ts";

function secureCookie(): boolean {
  return process.env.NODE_ENV === "production";
}

export async function hasDeskSession(config: AdminConfig): Promise<boolean> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifySessionToken(
    token,
    config.password,
    config.sessionSecret,
    Math.floor(Date.now() / 1000)
  );
}

export async function requireDeskSession(): Promise<AdminConfig> {
  const config = readAdminConfig();
  if (!config) redirect("/");
  if (!(await hasDeskSession(config))) redirect(`/${config.pathSegment}`);
  return config;
}

export async function assertDeskSegment(segment: string): Promise<AdminConfig> {
  const config = readAdminConfig();
  if (!config || !pathMatches(segment, config.pathSegment)) notFound();
  return config;
}

async function loginIdentity(config: AdminConfig): Promise<string> {
  const headerList = await headers();
  const request = new Request("https://content-desk.internal/", { headers: headerList });
  const identity = getTrustedRequestIdentity(request) ?? "unknown";
  return loginIdentityKey(identity, config.sessionSecret);
}

export async function loginWithPassword(
  password: string
): Promise<{ ok: true } | { ok: false; message: string }> {
  const config = readAdminConfig();
  if (!config) return { ok: false, message: "The content desk is not available." };

  const identity = await loginIdentity(config);
  const now = Date.now();
  const decision = loginAttemptDecision(identity, now);
  if (!decision.allowed) {
    await waitForLoginFailure();
    return {
      ok: false,
      message: `Too many attempts. Try again in ${decision.retryAfterSeconds} seconds.`,
    };
  }

  if (!passwordsMatch(password, config.password, config.sessionSecret)) {
    recordLoginFailure(identity, now);
    await waitForLoginFailure();
    return { ok: false, message: "That password is not correct." };
  }

  recordLoginSuccess(identity);
  const store = await cookies();
  store.set(
    SESSION_COOKIE_NAME,
    createSessionToken(config.password, config.sessionSecret, Math.floor(now / 1000)),
    sessionCookieOptions(secureCookie())
  );
  return { ok: true };
}

export async function clearDeskSession(): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, "", { ...sessionCookieOptions(secureCookie()), maxAge: 0 });
}
