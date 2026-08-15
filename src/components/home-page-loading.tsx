import Link from "next/link";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import Image from "next/image";

export function HomePageLoading() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-surface/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/trojan-logo.png"
              alt="Center Grove High School Trojans logo"
              width="32"
              height="32"
              className="object-contain"
            />
            <span>
              <span className="block font-serif text-[1rem] leading-none text-ink">
                SNHS
              </span>
              <span className="eyebrow mt-0.5 block text-[0.58rem] leading-none text-muted-foreground">
                Center Grove High School
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              key={"/"}
              href={"/"}
              aria-hidden="true"
              className={cn(
                "relative py-2 text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:origin-left after:scale-x-100 after:bg-primary after:transition-transform after:duration-200 after:ease-[var(--ease-out)] font-medium")
              }
            >
              Home
            </Link>
            <Link
              key={"/events"}
              href={"/events"}
              aria-hidden="true"
              className={cn(
                "relative py-2 text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-[var(--ease-out)] hover:after:scale-x-100 focus-visible:after:scale-x-100 text-ink text-muted-foreground hover:text-foreground"
              )}
            >
              Events
            </Link>
            <Link
              key={"/blogs"}
              href={"/blogs"}
              aria-hidden="true"
              className={cn(
                "relative py-2 text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-[var(--ease-out)] hover:after:scale-x-100 focus-visible:after:scale-x-100 text-ink text-muted-foreground hover:text-foreground"
              )}
            >
              Blog
            </Link>
            <Link
              key={"/journal"}
              href={"/journal"}
              aria-hidden="true"
              className={cn(
                "relative py-2 text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-[var(--ease-out)] hover:after:scale-x-100 focus-visible:after:scale-x-100 text-ink text-muted-foreground hover:text-foreground"
              )}
            >
              Journal
            </Link>
            <Link
              key={"/showcases"}
              href={"/showcases"}
              aria-hidden="true"
              className={cn(
                "relative py-2 text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-[var(--ease-out)] hover:after:scale-x-100 focus-visible:after:scale-x-100 text-ink text-muted-foreground hover:text-foreground"
              )}
            >
              Spotlights
            </Link>
            <Link
              key={"/about"}
              href={"/about"}
              aria-hidden="true"
              className={cn(
                "relative py-2 text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-[var(--ease-out)] hover:after:scale-x-100 focus-visible:after:scale-x-100 text-ink text-muted-foreground hover:text-foreground"
              )}
            >
              About
            </Link>
          </nav>
          <Link
            href="/donate"
            aria-hidden= "true"
            className={cn(
              "hidden h-9 items-center border px-5 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 active:translate-y-px lg:inline-flex border-primary bg-primary text-white hover:bg-[oklch(.43_.19_24)]"
            )}
          >
            Support SNHS
          </Link>

        </div>
      </header>

      <main id="main-content" tabIndex={-1} aria-busy="true">
        <p role="status" className="sr-only">
          Loading the latest chapter information and events
        </p>

        <section className="overflow-hidden border-b border-border bg-paper">
          <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="flex flex-col justify-between px-6 py-12 sm:py-16 lg:py-20 lg:pr-16">
              <p className="eyebrow max-w-lg text-muted-foreground">
                Center Grove High School / Chapter #1042 / Greenwood, Indiana
              </p>

              <div className="max-w-2xl py-16 lg:py-20">
                <p className="mb-5 font-mono text-xs text-primary">
                  Curiosity. Service. Community.
                </p>
                <h1 className="display text-[clamp(3.3rem,7vw,6.7rem)] leading-[0.91] text-ink">
                  Science Belongs In The <span className="text-primary">Community.</span>
                </h1>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Center Grove students turn what they learn into science nights, lab experiences, and hands-on outreach for younger learners across our community.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href="/events" className="action-primary">
                    Explore our events
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/about" className="action-secondary">
                    Meet the chapter
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 border-t border-ink/20 pt-4 text-sm text-muted-foreground sm:grid-cols-3">
                <p className="py-2 sm:pr-4">Student-led at Center Grove</p>
                <p className="border-border py-2 sm:border-l sm:px-4">Founded 2024</p>
                <p className="border-border py-2 sm:border-l sm:pl-4">Outreach beyond the classroom</p>
              </div>
            </div>

            <div className="image-frame relative min-h-[52svh] overflow-hidden border-x-0 border-b-0 lg:min-h-full lg:border-y-0 lg:border-r-0">
              <ImageWithSkeleton
                src="/photos/events/Fall_Fest_Table-25-26/IMG_2256.JPG"
                alt="Science NHS members working together at a Center Grove event"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent px-6 pb-6 pt-24 text-white">
                <p className="max-w-xs font-serif text-lg leading-snug">Hands-on science, shared beyond the classroom.</p>
                <p className="eyebrow text-[0.58rem] text-white/75">Center Grove / In the field</p>
              </div>
              <div className="absolute left-0 top-10 h-20 w-1 bg-primary" aria-hidden="true" />
            </div>
          </div>
        </section>
        <div className="flex items-center justify-center">
          <Loader2 className="h-20 w-20 animate-spin text-primary"/>
        </div>
      </main>
    </>
  );
}
