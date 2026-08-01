import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ScrollReveal } from "@/components/scroll-reveal";
import { NewsletterPopup } from "@/components/newsletter-signup";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Science National Honor Society | Center Grove High School",
    template: "%s | Science NHS",
  },
  description:
    "See how Center Grove High School Science National Honor Society serves the community through science outreach, member events, and hands-on learning.",
  applicationName: "Center Grove Science NHS",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "LcUpDFC3b72TIKDmHTSXqtf_lOzSPmHsJ5mYV6n8uZU",
  },
  openGraph: {
    title: "Science National Honor Society | Center Grove High School",
    description:
      "Science outreach, service, and member events from Center Grove High School Science NHS.",
    siteName: "Center Grove Science NHS",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ScrollReveal />
        {children}
        <NewsletterPopup />
        {process.env.VERCEL ? <Analytics /> : null}
        {process.env.VERCEL ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
