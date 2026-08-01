import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleDashed, LockKeyhole, ShieldCheck } from "lucide-react";
import { DonationPlanner } from "@/components/donation-planner";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { loadClubInfo, loadFutureSupportAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Support SNHS",
  description:
    "Preview how future donations will support Center Grove Science NHS community outreach and hands-on learning.",
  alternates: { canonical: "/donate" },
};

export default async function DonatePage() {
  const [clubInfo, futureSupportAreas] = await Promise.all([
    loadClubInfo(),
    loadFutureSupportAreas(),
  ]);

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main>
        <div className="border-b border-green-pale bg-green-ghost px-6 py-2.5">
          <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center text-xs text-primary">
            <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />
            Giving preview · No payments or donor information are collected
          </p>
        </div>

        <section className="editorial-reveal grain border-b border-border bg-paper py-16 lg:py-24">
          <div className="relative z-20 mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-20">
            <div>
              <p className="eyebrow mb-4 text-primary">Build the next science night</p>
              <h1 className="display max-w-4xl text-[2.7rem] text-ink sm:text-[3.7rem] lg:text-[4.8rem]">
                Small gifts become experiments students remember.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
                Future community support will help {clubInfo.shortName} bring more
                materials, demonstrations, and hands-on science to local students.
                The giving experience is prepared below, but payments remain closed.
              </p>
            </div>

            <aside className="border-l-2 border-primary pl-6">
              <LockKeyhole className="mb-5 h-5 w-5 text-primary" aria-hidden="true" />
              <p className="eyebrow mb-2 text-muted-foreground">Current status</p>
              <p className="font-serif text-xl leading-snug text-ink">Prepared, not processing.</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                No card fields, payment requests, or donor records exist on this site today.
              </p>
            </aside>
          </div>
        </section>

        <section className="section-reveal bg-surface py-14 lg:py-20" aria-labelledby="planner-heading">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="eyebrow mb-3 text-muted-foreground">A look ahead</p>
                <h2 id="planner-heading" className="display max-w-xl text-[2rem] text-ink sm:text-[2.4rem]">
                  A checkout-ready path, held safely offline.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-muted-foreground md:text-right">
                Try the amount controls. Nothing leaves this page and no payment provider is contacted.
              </p>
            </div>
            <DonationPlanner />
          </div>
        </section>

        <section className="section-reveal border-y border-border bg-paper py-16 lg:py-20" aria-labelledby="support-areas-heading">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-3 text-primary">Where support will go</p>
              <h2 id="support-areas-heading" className="display max-w-md text-[2rem] text-ink sm:text-[2.4rem]">
                Practical supplies. Real community science.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">
                The final campaign language and recipient will be confirmed with the school before the first gift is accepted.
              </p>
            </div>

            <ol className="border-t border-border">
              {futureSupportAreas.map((area, index) => (
                <li key={area.title} className="grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_1fr] sm:gap-5">
                  <span className="font-mono text-xs tabular-nums text-primary" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="grid gap-2 sm:grid-cols-[0.7fr_1.3fr] sm:gap-8">
                    <h3 className="text-sm font-semibold text-ink">{area.title}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">{area.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-reveal bg-surface py-14" aria-labelledby="readiness-heading">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid border border-border lg:grid-cols-3">
              <div className="border-b border-border p-6 lg:border-r lg:border-b-0">
                <p className="eyebrow text-muted-foreground">School-approved recipient</p>
                <p className="mt-2 text-sm font-semibold text-ink">Pending confirmation</p>
              </div>
              <div className="border-b border-border p-6 lg:border-r lg:border-b-0">
                <p className="eyebrow text-muted-foreground">Payment provider</p>
                <p className="mt-2 text-sm font-semibold text-ink">Not connected</p>
              </div>
              <div className="p-6">
                <p className="eyebrow text-muted-foreground">Tax deductibility</p>
                <p className="mt-2 text-sm font-semibold text-ink">No claim is being made</p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-center">
              <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" />
              <div>
                <p id="readiness-heading" className="font-serif text-xl text-ink">Questions about future support?</p>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                  Contact the chapter advisor. Never send card numbers, bank details, or identification documents by email.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/legal/terms#support" className="action-secondary">
                  Read support terms
                </Link>
                <a href={`mailto:${clubInfo.contact.sponsorEmail}`} className="action-primary">
                  Contact {clubInfo.contact.sponsorName}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
