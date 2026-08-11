import assert from "node:assert/strict";
import test from "node:test";
import {
  buildContentSecurityPolicy,
  buildSecurityHeaders,
} from "./security-headers.ts";

test("production CSP blocks inline event handlers and embedding", () => {
  const policy = buildContentSecurityPolicy(false);

  assert.match(policy, /script-src-attr 'none'/);
  assert.match(policy, /base-uri 'none'/);
  assert.match(policy, /frame-ancestors 'none'/);
  assert.match(policy, /object-src 'none'/);
  assert.match(policy, /upgrade-insecure-requests/);
  assert.doesNotMatch(policy, /'unsafe-eval'/);
});

test("development CSP permits tooling without weakening production", () => {
  const policy = buildContentSecurityPolicy(true);

  assert.match(policy, /'unsafe-eval'/);
  assert.match(policy, /connect-src 'self' ws: http: https:/);
  assert.doesNotMatch(policy, /upgrade-insecure-requests/);
});

test("production headers deny framing and require HTTPS for subdomains", () => {
  const headers = new Map(
    buildSecurityHeaders(false).map(({ key, value }) => [key, value])
  );

  assert.equal(headers.get("X-Frame-Options"), "DENY");
  assert.equal(
    headers.get("Strict-Transport-Security"),
    "max-age=31536000; includeSubDomains"
  );
  assert.match(headers.get("Permissions-Policy") ?? "", /payment=\(\)/);
});

test("development omits HSTS so local HTTP remains usable", () => {
  const headerNames = buildSecurityHeaders(true).map(({ key }) => key);

  assert.equal(headerNames.includes("Strict-Transport-Security"), false);
});
