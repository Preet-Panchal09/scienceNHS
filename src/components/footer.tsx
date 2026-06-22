import Link from "next/link";
import { FlaskConical } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-paper mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-10 md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <FlaskConical className="h-3.5 w-3.5" />
              </div>
              <span className="font-serif text-ink text-[1rem]">
                Science National Honor Society
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Chapter #1042 · Center Grove High School · Greenwood, Indiana.
              Promoting scientific excellence through education and community
              service since 2018.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="eyebrow text-muted-foreground mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/events", label: "Events" },
                { href: "/about", label: "About" },
                { href: "/donate", label: "Support SNHS" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow text-muted-foreground mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li className="text-sm text-muted-foreground">
                Ms. Sarah Henderson
              </li>
              <li>
                <a
                  href="mailto:shenderson@centergrove.k12.in.us"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors break-all"
                >
                  shenderson@centergrove.k12.in.us
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                Room 214 · Science Wing
              </li>
            </ul>
          </div>
        </div>

        <hr className="rule my-10" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="eyebrow text-muted-foreground text-[0.65rem]">
            Science National Honor Society · Chapter #1042 · 2024–25
          </p>
          <p className="text-xs text-muted-foreground">
            Center Grove High School · Greenwood, Indiana
          </p>
        </div>
      </div>
    </footer>
  );
}
