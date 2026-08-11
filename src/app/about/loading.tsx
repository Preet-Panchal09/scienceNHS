import Link from "next/link";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";

export default function AboutLoading() {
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
          <Link href="/" className="text-sm font-semibold text-primary">
            Return home
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} aria-busy="true">
        <p role="status" className="sr-only">
          Loading chapter information
        </p>

        <section className="relative overflow-hidden border-b border-border py-32 lg:py-48">
          <div className="absolute inset-0">
            <ImageWithSkeleton
              src="/photos/events/Earth_Day_Cleaning-25-26/main.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative mx-auto max-w-7xl px-6">
            <p className="eyebrow mb-4 text-white">About</p>
            <h1 className="display mb-5 max-w-2xl text-[2.5rem] leading-[1.02] text-white sm:text-[3.4rem] lg:text-[4.5rem]">
              Science National
              <br />
              <span className="text-primary">Honor Society</span>
            </h1>
            <p className="max-w-lg leading-relaxed text-white/90">
              Opening the chapter record and leadership directory.
            </p>
          </div>
        </section>

        <section className="border-b border-border bg-surface py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <div className="border-t border-ink pt-1">
              <p className="eyebrow mb-6 text-muted-foreground">Quick facts</p>
              <div className="space-y-0" aria-hidden="true">
                {["Founded", "Chapter", "Members", "Meetings", "Sponsors"].map((label, index) => (
                  <div key={label} className="flex items-center justify-between border-b border-border py-4">
                    <span className="eyebrow text-[0.62rem] text-muted-foreground">{label}</span>
                    <span className={`h-px bg-ink/20 ${index % 2 ? "w-24" : "w-16"}`} />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="display max-w-3xl text-[1.5rem] leading-[1.2] text-ink sm:text-[2rem]">
                A place for students who care about science to lead, serve, and share what they know.
              </p>
              <div className="mt-8 max-w-2xl space-y-4" aria-hidden="true">
                <div className="h-px w-full bg-ink/20" />
                <div className="h-px w-11/12 bg-ink/15" />
                <div className="h-px w-4/5 bg-ink/15" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
