import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Beaker, ExternalLink, Package, School, ShieldCheck, Users } from "lucide-react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { amazonWishlistUrl } from "@/config/site";
import { loadClubInfo, loadFutureSupportAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Support SNHS",
  alternates: { canonical: "/donate" },
  description:
    "Support Center Grove Science NHS with classroom and outreach supplies through our Amazon wishlist, or learn how future community support will expand hands-on learning.",
};

const supportIcons = [School, Beaker, Users];

export default async function DonatePage() {
  const [clubInfo, futureSupportAreas] = await Promise.all([
    loadClubInfo(),
    loadFutureSupportAreas(),
  ]);
  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main id="main-content" tabIndex={-1}>
        <div className="border-b border-green-pale bg-green-ghost px-6 py-2.5">
          <p className="mx-auto max-w-7xl text-center text-xs text-primary">
            This site does not collect cash payments. You can support the chapter with
            supplies through the Amazon wishlist below.
          </p>
        </div>

        <section className="editorial-reveal border-b border-border bg-paper py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow mb-4 text-primary">Support SNHS</p>
            <h1 className="display mb-5 max-w-3xl text-[2.5rem] leading-[1.02] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
              Help science reach beyond the classroom.
            </h1>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              Science NHS uses community support to strengthen elementary science nights
              and other hands-on outreach. Cash donations are not accepted on this website.
            </p>
          </div>
        </section>

        <section
          className="section-reveal border-b border-border bg-surface py-16 lg:py-20"
          aria-labelledby="wishlist-heading"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="eyebrow mb-3 text-primary">In-kind support</p>
              <h2 id="wishlist-heading" className="display mb-4 max-w-lg text-[1.9rem] text-ink">
                Supply wishlist on Amazon
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                Purchase an item from the chapter&apos;s Amazon wishlist to help stock
                outreach activities and classroom programs. Checkout and shipping are
                handled entirely by Amazon on Amazon&apos;s website under Amazon&apos;s
                terms and privacy policy.
              </p>
              <ul className="mt-5 max-w-xl space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>
                  This site does not process payments, store card details, or complete
                  Amazon orders.
                </li>
                <li>
                  Wishlist items may change as needs change. Availability and pricing
                  are controlled by Amazon and its sellers.
                </li>
                <li>
                  No claim is made that a wishlist purchase is tax deductible.
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={amazonWishlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-primary"
                >
                  View Amazon wishlist
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/legal/terms#support" className="action-secondary">
                  Support terms
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <aside className="border border-border bg-paper p-7 sm:p-8">
              <Package className="mb-4 h-6 w-6 text-primary" aria-hidden="true" />
              <p className="eyebrow mb-2 text-muted-foreground">What to expect</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Selecting the wishlist opens Amazon in a new tab. Any purchase is a
                transaction between you and Amazon (or an Amazon seller), not a payment
                collected by this chapter website. Questions about chapter needs can be
                sent to the faculty sponsors below.
              </p>
            </aside>
          </div>
        </section>

        <section className="section-reveal bg-surface-soft py-16 lg:py-20" aria-labelledby="support-areas-heading">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow mb-3 text-muted-foreground">Where Support Goes</p>
            <h2 id="support-areas-heading" className="display mb-10 max-w-lg text-[1.9rem] text-ink">
              Practical support for real community science.
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {futureSupportAreas.map((area, index) => {
                const Icon = supportIcons[index % supportIcons.length];
                return (
                  <article key={area.title} className="border-l-2 border-green-pale pl-6">
                    <Icon className="mb-4 h-5 w-5 text-primary" aria-hidden="true" />
                    <h3 className="mb-2 text-sm font-medium text-ink">{area.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{area.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-reveal border-y border-border bg-paper py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-[auto_1fr_auto] md:items-center">
            <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" />
            <div>
              <p className="eyebrow mb-2 text-primary">Before you give</p>
              <h2 className="display text-xl text-ink">No cash payments are collected here.</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                Please do not email payment-card or bank information. In-kind support
                is offered only through the Amazon wishlist linked on this page. If cash
                or online payment options are approved later, this page will identify the
                school-approved recipient and payment method. No claim of tax deductibility
                is being made.
              </p>
            </div>
            <Link href="/legal/terms#support" className="action-secondary">
              Read support terms
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="section-reveal border-y border-border bg-green-ghost py-14">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
            <div>
              <p className="eyebrow mb-2 text-muted-foreground">Questions or Partnerships</p>
              <h2 className="display text-[1.5rem] text-ink">Talk with the chapter sponsors.</h2>
            </div>
            <a
              href={`mailto:${clubInfo.sponsors.map((sponsor) => sponsor.email).join(",")}`}
              className="action-primary"
            >
              Contact the sponsors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
