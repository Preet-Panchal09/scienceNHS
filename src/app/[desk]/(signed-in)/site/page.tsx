import Link from "next/link";
import { deskBasePath } from "@/components/admin/desk";
import { SITE_DOCUMENT_LABELS } from "@/lib/admin/options";

export const instant = false;

const COPY = {
  club_info: "Name, meetings, contact, sponsors, and logo.",
  stats: "The numbers shown on the public site.",
  leadership: "Officers and members shown on the about page.",
  mission_pillars: "The mission statements on the home page.",
  future_support_areas: "The ways people can support the chapter.",
} as const;

export default function SiteIndexPage() {
  const base = deskBasePath();
  return (
    <section>
      <h1 className="display text-3xl text-ink">Officers & club</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        These five documents are part of the public site. You can edit them and remove individual entries. The documents themselves stay, because the site needs each one.
      </p>
      <ul className="mt-8 divide-y divide-border border border-border bg-surface">
        {(Object.keys(SITE_DOCUMENT_LABELS) as (keyof typeof SITE_DOCUMENT_LABELS)[]).map((key) => (
          <li key={key} className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
            <div>
              <p className="font-semibold text-ink">{SITE_DOCUMENT_LABELS[key]}</p>
              <p className="text-sm text-muted-foreground">{COPY[key]}</p>
            </div>
            <Link href={`${base}/site/${key}`} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
              Edit
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
