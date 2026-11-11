import Link from "next/link";
import { Notice } from "./messages";

export function RecordList({
  title,
  description,
  createHref,
  createLabel,
  notice,
  rows,
}: {
  title: string;
  description: string;
  createHref: string;
  createLabel: string;
  notice?: string;
  rows: { href?: string; title: string; meta: string; status?: string; problem?: string }[];
}) {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-3xl text-ink">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <Link href={createHref} className="action-primary">
          {createLabel}
        </Link>
      </div>
      <Notice code={notice} />
      {rows.length === 0 ? (
        <p className="border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
          Nothing here yet.
        </p>
      ) : (
        <ul className="divide-y divide-border border border-border bg-surface">
          {rows.map((row, index) => (
            <li key={`${row.title}-${index}`} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div>
                <p className="font-semibold text-ink">{row.title}</p>
                <p className="text-sm text-muted-foreground">{row.meta}</p>
                {row.problem ? <p className="mt-1 text-sm text-destructive">{row.problem}</p> : null}
              </div>
              <div className="flex items-center gap-3">
                {row.status ? <span className="eyebrow text-primary">{row.status}</span> : null}
                {row.href ? (
                  <Link href={row.href} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
                    Edit
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
