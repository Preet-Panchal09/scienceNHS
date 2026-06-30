"use client";

import { useState } from "react";
import { CheckCircle, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const presets = ["$10", "$25", "$50", "$100"];

export function DonateForm() {
  const [selected, setSelected] = useState("$25");
  const [custom, setCustom] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    card: "",
    expiry: "",
    cvv: "",
  });

  const displayAmount = custom ? `$${custom}` : selected;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-ghost mb-5 border border-green-pale">
          <CheckCircle className="h-7 w-7 text-primary" />
        </div>
        <p className="font-serif text-[1.4rem] text-ink mb-2">
          Thank you, {form.name.split(" ")[0]}!
        </p>
        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed mb-5">
          Your{" "}
          <span className="font-medium text-ink">{displayAmount} contribution</span>{" "}
          would directly fund SNHS STEM outreach programming.
        </p>
        <div className="w-full p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 text-left">
          <span className="font-semibold block mb-1">Demo Only</span>
          No payment was processed. In the live platform, this would connect to
          an approved school fundraising channel.
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ name: "", email: "", card: "", expiry: "", cvv: "" });
            setCustom("");
            setSelected("$25");
          }}
          className="mt-6 text-xs text-primary hover:underline"
        >
          Reset demo
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Amount selector */}
      <div>
        <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-2">
          Contribution Amount
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setSelected(p);
                setCustom("");
              }}
              className={cn(
                "h-9 rounded-md border text-sm font-medium transition-all duration-150",
                selected === p && !custom
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-white text-ink hover:border-primary/40"
              )}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            $
          </span>
          <Input
            type="number"
            min="1"
            placeholder="Custom amount"
            value={custom}
            onChange={(e) => {
              setCustom(e.target.value);
              setSelected("");
            }}
            className="pl-6 bg-white"
          />
        </div>
      </div>

      {/* Donor info */}
      <div className="space-y-3">
        <div>
          <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
            Full Name
          </label>
          <Input
            required
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="bg-white"
          />
        </div>
        <div>
          <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
            Email
          </label>
          <Input
            required
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="bg-white"
          />
        </div>
      </div>

      {/* Mock card fields */}
      <div className="space-y-3 pt-2 border-t border-border">
        <p className="eyebrow text-[0.62rem] text-muted-foreground">
          Payment — Demo Only
        </p>
        <div>
          <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
            Card Number
          </label>
          <Input
            placeholder="•••• •••• •••• ••••"
            maxLength={19}
            value={form.card}
            onChange={(e) => {
              const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
              const formatted = raw.replace(/(.{4})/g, "$1 ").trim();
              setForm((f) => ({ ...f, card: formatted }));
            }}
            className="bg-white font-mono tracking-widest"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
              Expiry
            </label>
            <Input
              placeholder="MM / YY"
              maxLength={7}
              value={form.expiry}
              onChange={(e) => {
                const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
                const formatted =
                  raw.length > 2 ? `${raw.slice(0, 2)} / ${raw.slice(2)}` : raw;
                setForm((f) => ({ ...f, expiry: formatted }));
              }}
              className="bg-white font-mono"
            />
          </div>
          <div>
            <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
              CVV
            </label>
            <Input
              placeholder="•••"
              maxLength={4}
              value={form.cvv}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                }))
              }
              className="bg-white font-mono"
            />
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold transition-all duration-150 hover:bg-red-700"
      >
        <Lock className="h-4 w-4" />
        Complete {displayAmount} Contribution
      </button>

      {/* Disclaimer */}
      <p className="text-[0.7rem] text-muted-foreground text-center leading-relaxed">
        <span className="font-medium">Demo prototype.</span> No payment is
        collected or processed. Real donations handled through approved Center
        Grove school fundraising channels.
      </p>
    </form>
  );
}
