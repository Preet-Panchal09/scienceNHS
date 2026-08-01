import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CircleDashed } from "lucide-react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { loadClubInfo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Donation Not Completed",
  description: "Reserved for the future Center Grove Science NHS donation flow.",
  robots: { index: false, follow: false },
};

export default async function DonationCancelPage() {
  const clubInfo = await loadClubInfo();

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main className="flex flex-1 items-center bg-paper px-6 py-20">
        <section className="mx-auto w-full max-w-3xl border border-border bg-surface p-8 sm:p-12">
          <CircleDashed className="mb-8 h-7 w-7 text-primary" aria-hidden="true" />
          <p className="eyebrow mb-3 text-primary">Future checkout return</p>
          <h1 className="display max-w-2xl text-[2.4rem] text-ink sm:text-[3.2rem]">No donation was completed.</h1>
          <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
            Nothing was charged. This route is ready to receive donors who leave the future checkout before completing a gift.
          </p>
          <Link href="/donate" className="action-secondary mt-8">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to support preview
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
