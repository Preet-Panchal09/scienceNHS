import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { loadClubInfo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested Science NHS page could not be found.",
  robots: { index: false, follow: false },
};

export default async function NotFound() {
  const clubInfo = await loadClubInfo();
  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main className="flex flex-1 items-center bg-paper py-24">
        <div className="editorial-reveal mx-auto w-full max-w-7xl border-l border-primary px-6 sm:pl-10">
          <p className="eyebrow mb-4 text-primary">404</p>
          <h1 className="display mb-4 max-w-xl text-[2.4rem] text-ink sm:text-[3rem]">
            This page is not part of the experiment.
          </h1>
          <p className="mb-8 max-w-lg leading-relaxed text-muted-foreground">
            The page may have moved, or the event details may not be published yet.
          </p>
          <Link
            href="/"
            className="action-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
