import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { DonateForm } from "@/components/donate-form";
import { Progress } from "@/components/ui/progress";

export const metadata: Metadata = {
  title: "Support SNHS",
  description:
    "Support Science National Honor Society at Center Grove High School. Fund STEM outreach, competition fees, and educational programming.",
};

const tiers = [
  {
    amount: "$10",
    label: "Lab Partner",
    impact: "Supplies for 2 elementary students at Lab Night",
  },
  {
    amount: "$25",
    label: "Experiment Sponsor",
    impact: "Full lab kit for one hands-on experiment station",
  },
  {
    amount: "$50",
    label: "Competition Supporter",
    impact: "Science Bowl or STEM Fair registration for one member",
  },
  {
    amount: "$100",
    label: "Outreach Champion",
    impact: "Supplies for an entire Lab Night station — 25 students",
  },
];

const sponsors = [
  { tier: "Gold", name: "Greenwood Medical Group", desc: "Platinum partner since 2022" },
  { tier: "Silver", name: "INDY STEM Solutions", desc: "Supporting STEM education regionally" },
  { tier: "Bronze", name: "Center Grove PTO", desc: "Community partner" },
];

const tierColors: Record<string, { bg: string; text: string }> = {
  Gold: { bg: "oklch(0.90 0.08 82)", text: "oklch(0.45 0.12 82)" },
  Silver: { bg: "oklch(0.88 0.012 145)", text: "oklch(0.40 0.08 145)" },
  Bronze: { bg: "oklch(0.90 0.04 50)", text: "oklch(0.45 0.08 50)" },
};

export default function DonatePage() {
  return (
    <>
      <Nav />

      {/* ── DEMO BANNER ── */}
      <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5">
        <p className="mx-auto max-w-7xl text-xs text-amber-800 text-center">
          <span className="font-semibold">Demo Mode</span> — This is a
          prototype demonstration. No payment information is collected or
          processed.
        </p>
      </div>

      {/* ── HEADER ── */}
      <section className="border-b border-border bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-4">Support</p>
          <h1 className="display text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] text-ink mb-4 leading-[1.08] max-w-xl">
            Support Science NHS
          </h1>
          <p className="text-muted-foreground max-w-lg leading-relaxed">
            Every contribution funds STEM outreach supplies, competition entry
            fees, and educational programming for students across the Center
            Grove district.
          </p>
        </div>
      </section>

      {/* ── MAIN ── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">

            {/* ── LEFT: context ── */}
            <div className="space-y-8">
              {/* Progress */}
              <div className="bg-white border border-border rounded-lg p-7">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="font-medium text-ink text-sm">STEM Outreach Fund · 2024–25</p>
                  <p className="eyebrow text-[0.62rem] text-muted-foreground">42% funded</p>
                </div>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-serif text-[2.4rem] text-ink leading-none">
                    $850
                  </span>
                  <span className="text-sm text-muted-foreground">raised of $2,000 goal</span>
                </div>
                <Progress value={42.5} className="h-2.5 mb-2" />
                <p className="text-xs text-muted-foreground">
                  $1,150 remaining · Goal reached by May 2025
                </p>
              </div>

              {/* Impact tiers */}
              <div>
                <p className="eyebrow text-muted-foreground mb-5">
                  What Your Support Funds
                </p>
                <div className="space-y-3">
                  {tiers.map((t) => (
                    <div
                      key={t.amount}
                      className="flex gap-5 p-4 border border-border rounded-lg bg-white"
                    >
                      <div className="shrink-0">
                        <span
                          className="font-serif text-[1.3rem] text-ink leading-none"
                          style={{ fontVariantNumeric: "tabular-nums" }}
                        >
                          {t.amount}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink mb-0.5">
                          {t.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.impact}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current sponsors */}
              <div>
                <p className="eyebrow text-muted-foreground mb-5">
                  Current Sponsors
                </p>
                <div className="space-y-3">
                  {sponsors.map((s) => (
                    <div
                      key={s.name}
                      className="flex items-center gap-4 p-4 bg-white border border-border rounded-lg"
                    >
                      <div
                        className="h-9 w-9 rounded-md shrink-0 flex items-center justify-center text-[0.6rem] font-bold"
                        style={{
                          background: tierColors[s.tier]?.bg,
                          color: tierColors[s.tier]?.text,
                        }}
                      >
                        {s.tier[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">{s.name}</p>
                        <p className="text-xs text-muted-foreground">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  Interested in sponsoring SNHS?{" "}
                  <a
                    href="mailto:shenderson@centergrove.k12.in.us"
                    className="text-primary hover:underline"
                  >
                    Contact Ms. Henderson
                  </a>
                </p>
              </div>
            </div>

            {/* ── RIGHT: form ── */}
            <div className="lg:sticky lg:top-24">
              <div className="bg-white border border-border rounded-lg overflow-hidden">
                {/* Form header */}
                <div
                  className="px-7 py-5 border-b border-border"
                  style={{ background: "oklch(0.94 0.010 145)" }}
                >
                  <p className="font-medium text-ink">Make a Contribution</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    All fundraising conducted through approved school channels
                  </p>
                </div>

                <div className="p-7">
                  <DonateForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
