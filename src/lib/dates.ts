const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** The civil time zone used for all public "today" and monthly boundaries. */
export const SITE_TIME_ZONE = "America/Indiana/Indianapolis";

/** Center Grove school years begin on September 1. This value is one-based. */
export const SCHOOL_YEAR_START_MONTH = 9;

export interface DateOnlyParts {
  year: number;
  month: number;
  day: number;
}

export function getDateOnlyParts(value: string): DateOnlyParts | null {
  const match = DATE_ONLY_PATTERN.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day, 12));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

export function parseDateOnly(value: string): Date | null {
  const parts = getDateOnlyParts(value);
  if (!parts) return null;
  const { year, month, day } = parts;
  const date = new Date(Date.UTC(year, month - 1, day, 12));
  return date;
}

export function getDateKeyInTimeZone(
  date: Date,
  timeZone = SITE_TIME_ZONE
): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}

export function getMonthKeyInTimeZone(
  date: Date,
  timeZone = SITE_TIME_ZONE
): string {
  return getDateKeyInTimeZone(date, timeZone).slice(0, 7);
}

export function formatDateOnly(
  value: string,
  options: Intl.DateTimeFormatOptions
): string {
  const date = parseDateOnly(value);
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    ...options,
    timeZone: SITE_TIME_ZONE,
  }).format(date);
}

export function getSchoolYearStartForDateOnly(value: string): number | null {
  const parts = getDateOnlyParts(value);
  if (!parts) return null;

  return parts.month >= SCHOOL_YEAR_START_MONTH
    ? parts.year
    : parts.year - 1;
}

export function formatSchoolYear(startYear: number): string {
  return `${startYear}-${String(startYear + 1).slice(-2)}`;
}
