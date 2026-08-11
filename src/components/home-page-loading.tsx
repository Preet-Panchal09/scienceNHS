import Link from "next/link";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";

export function HomePageLoading() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-surface/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center border border-primary font-mono text-[0.6rem] font-semibold tracking-[0.08em] text-primary">
              SNHS
            </span>
            <span>
              <span className="block font-serif text-[1rem] leading-none text-ink">
                Science NHS
              </span>
              <span className="eyebrow mt-0.5 block text-[0.58rem] leading-none text-muted-foreground">
                Center Grove High School
              </span>
            </span>
          </Link>
          <span className="eyebrow text-[0.58rem] text-muted-foreground" aria-hidden="true">
            Chapter record
          </span>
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
                Science NHS / Center Grove / Greenwood, Indiana
              </p>

              <div className="max-w-2xl py-16 lg:py-20">
                <p className="mb-5 font-mono text-xs text-primary">
                  Curiosity. Service. Community.
                </p>
                <h1 className="display text-[clamp(3.3rem,7vw,6.7rem)] leading-[0.91] text-ink">
                  Science Belongs In The <span className="text-primary">Community.</span>
                </h1>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Opening the latest chapter stories, outreach events, and hands-on science from
                  across our community.
                </p>
              </div>

              <div className="grid grid-cols-1 border-t border-ink/20 pt-4 text-sm text-muted-foreground sm:grid-cols-3">
                <p className="py-2 sm:pr-4">Student-led at Center Grove</p>
                <p className="border-border py-2 sm:border-l sm:px-4">Community science</p>
                <p className="border-border py-2 sm:border-l sm:pl-4">Loading the latest record</p>
              </div>
            </div>

            <div className="image-frame relative min-h-[52svh] overflow-hidden border-x-0 border-b-0 lg:min-h-full lg:border-y-0 lg:border-r-0">
              <ImageWithSkeleton
                src="/photos/events/Fall_Fest_Table-25-26/IMG_2256.JPG"
                alt=""
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent px-6 pb-6 pt-24 text-white">
                <p className="max-w-xs font-serif text-lg leading-snug">
                  Hands-on science, shared beyond the classroom.
                </p>
              </div>
              <div className="absolute left-0 top-10 h-20 w-1 bg-primary" aria-hidden="true" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
