"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/home", label: "Overview" },
  { href: "/events", label: "Events" },
  { href: "/blogs", label: "Blogs" },
  { href: "/journal", label: "Journal" },
  { href: "/showcases", label: "Spotlights" },
  { href: "/gallery", label: "Photos" },
  { href: "/site", label: "Officers & club" },
] as const;

export function DeskNav({ segment }: { segment: string }) {
  const pathname = usePathname();
  const base = `/${segment}`;
  return (
    <nav aria-label="Content desk" className="mx-auto flex max-w-5xl flex-wrap gap-2 px-6 pb-4">
      {LINKS.map((link) => {
        const href = `${base}${link.href}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={link.href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-9 items-center border px-3 text-sm",
              active
                ? "border-primary bg-primary text-white"
                : "border-border bg-paper text-ink hover:border-primary"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
