import assert from "node:assert/strict";
import test from "node:test";
import {
  formatDonationAmount,
  maximumDonationCents,
  minimumDonationCents,
  parseDonationDollars,
} from "./donations.ts";

test("parses whole-dollar and two-decimal donation amounts", () => {
  assert.deepEqual(parseDonationDollars("25"), { ok: true, cents: 2_500 });
  assert.deepEqual(parseDonationDollars(" 25.5 "), { ok: true, cents: 2_550 });
  assert.deepEqual(parseDonationDollars("25.50"), { ok: true, cents: 2_550 });
});

test("rejects malformed, low, and excessive donation amounts", () => {
  assert.deepEqual(parseDonationDollars(""), { ok: false, reason: "empty" });
  assert.deepEqual(parseDonationDollars("$25"), { ok: false, reason: "format" });
  assert.deepEqual(parseDonationDollars("10.999"), { ok: false, reason: "format" });
  assert.deepEqual(parseDonationDollars(String(minimumDonationCents / 100 - 1)), {
    ok: false,
    reason: "minimum",
  });
  assert.deepEqual(parseDonationDollars(String(maximumDonationCents / 100 + 1)), {
    ok: false,
    reason: "maximum",
  });
});

test("formats cents as US dollars", () => {
  assert.equal(formatDonationAmount(2_500), "$25.00");
});
