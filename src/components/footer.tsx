import Link from "next/link";
import Image from "next/image";
import { clubInfo } from "@/data/club-info";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-foreground mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-10 md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-md overflow-hidden bg-white">
                <Image src={clubInfo.logoPath} alt="Center Grove Trojans" width={28} height={28} className="object-contain" />
              </div>
              <span className="font-serif text-white text-[1rem]">
                {clubInfo.name}
              </span>
            </div>
            <p className="text-sm text-white/40 max-w-xs leading-relaxed">
              Chapter {clubInfo.chapter} · {clubInfo.school} · {clubInfo.city}.
              Promoting scientific excellence through education and community
              service since {clubInfo.founded}.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="eyebrow text-white/40 mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {clubInfo.navigation.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow text-white/40 mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li className="text-sm text-white/60">
                {clubInfo.contact.sponsorName}
              </li>
              <li>
                <a
                  href={`mailto:${clubInfo.contact.sponsorEmail}`}
                  className="text-sm text-white/60 hover:text-white transition-colors break-all"
                >
                  {clubInfo.contact.sponsorEmail}
                </a>
              </li>
              <li className="text-sm text-white/60">
                {clubInfo.contact.sponsorLocation}
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-white/10 my-10" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="eyebrow text-white/40 text-[0.65rem]">
            {clubInfo.name} · Chapter {clubInfo.chapter} · {clubInfo.copyrightYear}
          </p>
          <p className="text-xs text-white/40">
            {clubInfo.school} · {clubInfo.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
