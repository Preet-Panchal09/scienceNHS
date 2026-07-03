"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { clubInfo } from "@/data/club-info";

const links = clubInfo.navigation.filter(l => l.label !== "Support SNHS");

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-md overflow-hidden bg-white">
            <Image src={clubInfo.logoPath} alt="Center Grove Trojans" width={32} height={32} className="object-contain" />
          </div>
          <div>
            <p className="font-serif text-[1.05rem] leading-none text-ink tracking-tight">
              {clubInfo.shortName}
            </p>
            <p className="eyebrow text-[0.58rem] text-muted-foreground leading-none mt-0.5">
              {clubInfo.school}
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "px-4 py-2 rounded-md text-sm transition-colors duration-150",
                pathname === l.href
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Donate CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/donate"
            className={cn(
              "hidden md:inline-flex items-center h-9 px-5 rounded-full text-sm font-semibold transition-all duration-150",
              pathname === "/donate"
                ? "bg-gold text-white"
                : "bg-primary text-primary-foreground hover:bg-red-700"
            )}
          >
            Support {clubInfo.shortName}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex items-center justify-center h-9 w-9 rounded-md border border-border text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-paper px-6 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "px-3 py-2.5 rounded-md text-sm transition-colors",
                pathname === l.href
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/donate"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center h-10 px-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
          >
            Support {clubInfo.shortName}
          </Link>
        </div>
      )}
    </header>
  );
}
