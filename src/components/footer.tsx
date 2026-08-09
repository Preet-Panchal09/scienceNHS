import Link from "next/link";
import Image from "next/image";
import { loadClubInfo } from "@/lib/content";
import { NewsletterSignup } from "@/components/newsletter-signup";

export async function Footer() {
  const clubInfo = await loadClubInfo();
  return (
    <footer className="mt-auto border-t-4 border-primary bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_auto_auto_auto] lg:gap-14">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden bg-white">
                <Image
                  src={clubInfo.logoPath}
                  alt="Center Grove High School Trojans logo"
                  width={28}
                  height={28}
                  className="object-contain"
                  suppressHydrationWarning
                />
              </div>
              <span className="font-serif text-[1.2rem] text-ink">
                {clubInfo.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Chapter {clubInfo.chapter} · {clubInfo.school} · {clubInfo.city}.
              Promoting scientific excellence through education and community
              service since {clubInfo.founded}.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4 text-primary">Navigate</p>
            <ul className="space-y-2.5">
              {clubInfo.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="animated-underline text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-primary">Site Policies</p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/legal/terms"
                  className="animated-underline text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/privacy"
                  className="animated-underline text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/accessibility"
                  className="animated-underline text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-primary">Contact</p>
            <ul className="space-y-2.5">
              {clubInfo.sponsors.map((sponsor) => (
                <li key={sponsor.email} className="space-y-1">
                  <p className="text-sm text-muted-foreground">{sponsor.name}</p>
                  <a
                    href={`mailto:${sponsor.email}`}
                    className="animated-underline break-all text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {sponsor.email}
                  </a>
                  {sponsor.location && (
                    <p className="text-sm text-muted-foreground">{sponsor.location}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-5 border-y border-border py-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
          <div>
            <p className="eyebrow mb-2 text-primary">Monthly field notes</p>
            <p className="font-serif text-xl leading-snug text-ink">
              The month’s story, spotlights, and events—in one email.
            </p>
          </div>
          <NewsletterSignup compact />
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 md:flex-row md:items-center">
          <p className="eyebrow text-[0.65rem] text-muted-foreground">
            © {clubInfo.copyrightYear} {clubInfo.shortName} · Chapter {clubInfo.chapter}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span>{clubInfo.school} · {clubInfo.city}</span>
            <Link href="/legal" className="animated-underline hover:text-primary">
              Legal & policies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
