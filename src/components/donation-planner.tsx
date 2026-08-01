"use client";

import { useId, useState } from "react";
import { LockKeyhole, ReceiptText } from "lucide-react";
import {
  formatDonationAmount,
  maximumDonationCents,
  minimumDonationCents,
  parseDonationDollars,
  suggestedDonationAmounts,
} from "@/lib/donations";

const amountErrorMessages = {
  format: "Enter a dollar amount with no more than two decimal places.",
  minimum: `The future minimum donation will be ${formatDonationAmount(minimumDonationCents)}.`,
  maximum: `The future maximum donation will be ${formatDonationAmount(maximumDonationCents)}.`,
} as const;

export function DonationPlanner() {
  const customAmountId = useId();
  const amountHelpId = useId();
  const [selectedCents, setSelectedCents] = useState<number | null>(2_500);
  const [customAmount, setCustomAmount] = useState("");
  const customResult = parseDonationDollars(customAmount);
  const plannedCents = selectedCents ?? (customResult.ok ? customResult.cents : null);
  const customError =
    selectedCents === null && !customResult.ok && customResult.reason !== "empty"
      ? amountErrorMessages[customResult.reason]
      : null;

  return (
    <div className="border border-border bg-surface">
      <div className="grid border-b border-border sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="px-6 py-5 sm:px-8">
          <p className="eyebrow mb-2 text-primary">Future gift planner</p>
          <h2 className="display text-[1.65rem] text-ink">Choose what you may give.</h2>
        </div>
        <div className="border-t border-border bg-green-ghost px-6 py-4 sm:border-t-0 sm:border-l sm:px-8">
          <p className="eyebrow text-muted-foreground">Preview only</p>
          <p className="mt-1 text-sm font-semibold text-ink">Checkout is not connected</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <fieldset className="px-6 py-7 sm:px-8 sm:py-9">
          <legend className="text-sm font-semibold text-ink">Select a one-time amount</legend>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {suggestedDonationAmounts.map((amount) => {
              const selected = selectedCents === amount;
              return (
                <button
                  key={amount}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setSelectedCents(amount);
                    setCustomAmount("");
                  }}
                  className={`min-h-12 border px-3 text-sm font-semibold tabular-nums transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:translate-y-px ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-paper text-ink hover:border-primary hover:text-primary"
                  }`}
                >
                  {formatDonationAmount(amount).replace(".00", "")}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <label htmlFor={customAmountId} className="text-sm font-semibold text-ink">
              Or plan a custom amount
            </label>
            <div className="mt-2 flex border border-input bg-paper focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <span className="flex w-11 items-center justify-center border-r border-input text-sm text-muted-foreground" aria-hidden="true">
                $
              </span>
              <input
                id={customAmountId}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={customAmount}
                aria-describedby={amountHelpId}
                aria-invalid={Boolean(customError)}
                onChange={(event) => {
                  setSelectedCents(null);
                  setCustomAmount(event.target.value);
                }}
                placeholder="Other amount"
                className="min-h-12 min-w-0 flex-1 bg-transparent px-4 text-base tabular-nums text-ink outline-none placeholder:text-muted-foreground/70"
              />
            </div>
            <p id={amountHelpId} className={`mt-2 min-h-5 text-xs ${customError ? "text-destructive" : "text-muted-foreground"}`} aria-live="polite">
              {customError ?? `${formatDonationAmount(minimumDonationCents)} minimum · ${formatDonationAmount(maximumDonationCents)} maximum`}
            </p>
          </div>
        </fieldset>

        <div className="flex flex-col justify-between border-t border-border bg-ink px-6 py-7 text-paper sm:px-8 sm:py-9 lg:border-t-0 lg:border-l">
          <div>
            <p className="eyebrow text-white/60">Planned support</p>
            <p className="mt-3 font-serif text-[2.4rem] leading-none tabular-nums">
              {plannedCents ? formatDonationAmount(plannedCents) : "—"}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
              This amount stays in your browser. It is not submitted, stored, or charged.
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              disabled
              aria-describedby="checkout-status"
              className="flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 border border-white/20 bg-white/10 px-4 text-sm font-semibold text-white/55"
            >
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              Checkout opens after approval
            </button>
            <p id="checkout-status" className="mt-3 flex items-start gap-2 text-xs leading-5 text-white/60">
              <ReceiptText className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Receipts and payment details will be handled by the approved provider when giving opens.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
