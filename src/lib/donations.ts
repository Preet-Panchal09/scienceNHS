export const donationCurrency = "USD";
export const suggestedDonationAmounts = [10_00, 25_00, 50_00, 100_00] as const;
export const minimumDonationCents = 5_00;
export const maximumDonationCents = 5_000_00;

export type DonationAmountResult =
  | { ok: true; cents: number }
  | { ok: false; reason: "empty" | "format" | "minimum" | "maximum" };

export function parseDonationDollars(value: string): DonationAmountResult {
  const normalized = value.trim();
  if (!normalized) return { ok: false, reason: "empty" };
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) {
    return { ok: false, reason: "format" };
  }

  const [dollars, decimal = ""] = normalized.split(".");
  const cents = Number(dollars) * 100 + Number(decimal.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents)) return { ok: false, reason: "format" };
  if (cents < minimumDonationCents) return { ok: false, reason: "minimum" };
  if (cents > maximumDonationCents) return { ok: false, reason: "maximum" };

  return { ok: true, cents };
}

export function formatDonationAmount(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: donationCurrency,
  }).format(cents / 100);
}
