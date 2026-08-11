import assert from "node:assert/strict";
import test from "node:test";
import { focusTrapTargetIndex } from "./newsletter-popup.ts";

test("focus trap wraps forward from the last control", () => {
  assert.equal(focusTrapTargetIndex(3, 2, false), 0);
});

test("focus trap wraps backward from the first control", () => {
  assert.equal(focusTrapTargetIndex(3, 0, true), 2);
});

test("focus trap brings stray focus back inside the dialog", () => {
  assert.equal(focusTrapTargetIndex(3, -1, false), 0);
  assert.equal(focusTrapTargetIndex(3, -1, true), 2);
});

test("focus trap leaves ordinary in-dialog tab movement to the browser", () => {
  assert.equal(focusTrapTargetIndex(3, 1, false), null);
  assert.equal(focusTrapTargetIndex(3, 1, true), null);
  assert.equal(focusTrapTargetIndex(0, -1, false), null);
});
