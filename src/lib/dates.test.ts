import assert from "node:assert/strict";
import test from "node:test";
import {
  formatDateOnly,
  formatSchoolYear,
  getDateKeyInTimeZone,
  getDateOnlyParts,
  getMonthKeyInTimeZone,
  getSchoolYearStartForDateOnly,
  parseDateOnly,
  SCHOOL_YEAR_START_MONTH,
  SITE_TIME_ZONE,
} from "./dates.ts";

test("date-only values validate real calendar dates without changing days", () => {
  assert.deepEqual(getDateOnlyParts("2028-02-29"), {
    year: 2028,
    month: 2,
    day: 29,
  });
  assert.equal(parseDateOnly("2028-02-29")?.toISOString(), "2028-02-29T12:00:00.000Z");
  assert.equal(parseDateOnly("2027-02-29"), null);
  assert.equal(parseDateOnly("08/31/2026"), null);
  assert.equal(
    formatDateOnly("2026-08-31", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    "August 31, 2026"
  );
});

test("Indianapolis midnight controls site day and month boundaries", () => {
  const beforeMidnight = new Date("2026-09-01T03:59:59Z");
  const atMidnight = new Date("2026-09-01T04:00:00Z");

  assert.equal(SITE_TIME_ZONE, "America/Indiana/Indianapolis");
  assert.equal(getDateKeyInTimeZone(beforeMidnight), "2026-08-31");
  assert.equal(getMonthKeyInTimeZone(beforeMidnight), "2026-08");
  assert.equal(getDateKeyInTimeZone(atMidnight), "2026-09-01");
  assert.equal(getMonthKeyInTimeZone(atMidnight), "2026-09");
});

test("all archives use the August 1 school-year boundary", () => {
  assert.equal(SCHOOL_YEAR_START_MONTH, 8);
  assert.equal(getSchoolYearStartForDateOnly("2026-07-31"), 2025);
  assert.equal(getSchoolYearStartForDateOnly("2026-08-01"), 2026);
  assert.equal(getSchoolYearStartForDateOnly("2026-08-31"), 2026);
  assert.equal(getSchoolYearStartForDateOnly("2026-09-01"), 2026);
  assert.equal(formatSchoolYear(2026), "2026-27");
  assert.equal(getSchoolYearStartForDateOnly("2026-02-30"), null);
});
