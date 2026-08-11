import Link from "next/link";

export default function EventDetailLoading() {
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
          <Link href="/events" className="text-sm font-semibold text-primary">
            All events
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} aria-busy="true">
        <p role="status" className="sr-only">
          Loading event details
        </p>

        <section className="grain bg-ink text-paper">
          <div className="mx-auto max-w-[90rem]">
            <nav aria-label="Breadcrumb" className="border-b border-white/10 px-6 py-3 lg:px-10">
              <ol className="flex items-center gap-2 text-xs text-paper/55">
                <li><Link href="/">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/events">Events</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-paper/85">Opening event</li>
              </ol>
            </nav>

            <div className="grid lg:min-h-[42rem] lg:grid-cols-[0.84fr_1.16fr]">
              <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:py-20 xl:px-16">
                <p className="eyebrow mb-5 text-primary">Science NHS event archive</p>
                <h1 className="display max-w-2xl text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.96] text-paper">
                  Opening the event record.
                </h1>
                <p className="mt-7 max-w-lg text-base leading-7 text-paper/65 sm:text-lg">
                  The story, schedule, and photo record are being prepared.
                </p>
                <div className="mt-10 grid max-w-md grid-cols-[4rem_1fr] gap-5 border-l-2 border-primary pl-5" aria-hidden="true">
                  <div className="h-14 bg-white/10" />
                  <div className="space-y-3 py-1">
                    <div className="h-px w-full bg-white/25" />
                    <div className="h-px w-4/5 bg-white/15" />
                    <div className="h-px w-3/5 bg-white/15" />
                  </div>
                </div>
              </div>

              <div className="relative min-h-[23rem] overflow-hidden border-t border-white/10 bg-paper/5 lg:min-h-full lg:border-l lg:border-t-0" aria-hidden="true">
                <div className="absolute inset-8 border border-white/10 sm:inset-12" />
                <div className="absolute right-8 bottom-8 left-8 border-t border-white/15 pt-4 sm:right-12 sm:bottom-12 sm:left-12">
                  <span className="eyebrow text-[0.58rem] text-paper/45">Field notes loading</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
