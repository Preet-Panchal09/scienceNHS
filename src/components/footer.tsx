import Link from "next/link";
import Image from "next/image";
import { clubInfo } from "@/data/club-info";

export function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-primary bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-10 md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden bg-white">
                <Image src={clubInfo.logoPath} alt="Center Grove High School Trojans logo" width={28} height={28} className="object-contain" />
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

          {/* Navigation */}
          <div>
            <p className="eyebrow mb-4 text-primary">Navigate</p>
            <ul className="space-y-2.5">
              {clubInfo.navigation.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="animated-underline text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-4 text-primary">Contact</p>
            <ul className="space-y-2.5">
              <li className="text-sm text-muted-foreground">
                {clubInfo.contact.sponsorName}
              </li>
              <li>
                <a
                  href={`mailto:${clubInfo.contact.sponsorEmail}`}
                  className="animated-underline break-all text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {clubInfo.contact.sponsorEmail}
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                {clubInfo.contact.sponsorLocation}
              </li>
            </ul>
          </div>
        </div>

        <div className="my-10 h-px bg-border" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="eyebrow text-[0.65rem] text-muted-foreground">
            {clubInfo.name} · Chapter {clubInfo.chapter} · {clubInfo.copyrightYear}
          </p>
          <p className="text-xs text-muted-foreground">
            {clubInfo.school} · {clubInfo.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
