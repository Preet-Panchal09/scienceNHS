"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { clubInfo as siteConfig } from "@/data/club-info";
import type { ClubInfo } from "@/lib/content";

const links = siteConfig.navigation.filter((link) => link.label !== "Support SNHS");

export function Nav({ clubInfo }: { clubInfo: ClubInfo }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-[6px]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden border border-border bg-white">
            <Image
              src={clubInfo.logoPath}
              alt="Center Grove High School Trojans logo"
              width={32}
              height={32}
              className="object-contain"
              suppressHydrationWarning
            />
          </div>
          <div>
            <p className="font-serif text-[1rem] leading-none text-ink">
              {clubInfo.shortName}
            </p>
            <p className="eyebrow text-[0.58rem] text-muted-foreground leading-none mt-0.5">
              {clubInfo.school}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "relative py-2 text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-[var(--ease-out)] hover:after:scale-x-100 focus-visible:after:scale-x-100",
                isActive(l.href)
                  ? "font-medium text-ink after:scale-x-100"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/donate"
            aria-current={pathname === "/donate" ? "page" : undefined}
            className={cn(
              "hidden h-9 items-center border px-5 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 active:translate-y-px lg:inline-flex",
              pathname === "/donate"
                ? "border-primary bg-primary text-white"
                : "border-primary bg-primary text-white hover:bg-[oklch(.43_.19_24)]"
            )}
          >
            Support {clubInfo.shortName}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(!open)}
            className="custom-tooltip tooltip-below flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground lg:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            data-tooltip={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "grid bg-surface transition-[grid-template-rows,border-color] duration-300 ease-[var(--ease-out)] lg:hidden",
          open ? "grid-rows-[1fr] border-t border-border" : "pointer-events-none grid-rows-[0fr] border-t border-transparent"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "border-b border-border px-1 py-3 text-sm transition-colors",
                isActive(l.href)
                  ? "font-medium text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/donate"
            onClick={() => setOpen(false)}
            aria-current={pathname === "/donate" ? "page" : undefined}
            className="mt-3 flex h-10 items-center justify-center bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            Support {clubInfo.shortName}
          </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
