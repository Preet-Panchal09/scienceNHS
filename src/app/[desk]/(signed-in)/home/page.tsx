import Link from "next/link";
import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError } from "@/components/admin/messages";

export const instant = false;

const SECTIONS = [
  ["Events", "/events", "Dates, descriptions, and photos for the public calendar."],
  ["Blogs", "/blogs", "Chapter posts and member stories."],
  ["Journal", "/journal", "Approved community journal entries."],
  ["Spotlights", "/showcases", "Student and alumni profiles."],
  ["Photos", "/gallery", "Home, about, and event galleries."],
  ["Officers & club", "/site", "Officers, club facts, statistics, mission, and support areas."],
] as const;

export default async function DeskHomePage() {
  const base = deskBasePath();
  const loaded = await readDesk(async (store) => {
    const [events, blogs, journal, showcases, gallery] = await Promise.all([
      store.listEvents(),
      store.listBlogs(),
      store.listJournal(),
      store.listShowcases(),
      store.listGallery(),
    ]);
    return {
      Events: events.length,
      Blogs: blogs.length,
      Journal: journal.length,
      Spotlights: showcases.length,
      Photos: gallery.length,
    };
  });

  return (
    <section>
      <h1 className="display text-3xl text-ink">Overview</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Update the records the public site reads. Drafts stay hidden. Image files still live with the website, not in Supabase Storage.
      </p>
      {!loaded.ok ? <div className="mt-6"><LoadError message={loaded.message} /></div> : null}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map(([title, href, description]) => (
          <li key={href} className="border border-border bg-surface p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-serif text-2xl text-ink">{title}</h2>
              {loaded.ok && title !== "Officers & club" ? (
                <p className="text-sm text-muted-foreground">{loaded.value[title as keyof typeof loaded.value]}</p>
              ) : null}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            <Link href={`${base}${href}`} className="mt-4 inline-flex text-sm font-semibold text-primary underline-offset-4 hover:underline">
              Open
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
