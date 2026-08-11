import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { connection } from "next/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLdScript } from "@/components/json-ld";
import { ScrollReveal } from "@/components/scroll-reveal";
import { NewsletterPopup } from "@/components/newsletter-signup";
import { siteUrl } from "@/lib/site";
import { buildOrganizationJsonLd } from "@/lib/structured-data";
import "./globals.css";

const displayFont = Poppins({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Science National Honor Society | Center Grove High School",
    template: "%s | Science NHS",
  },
  description:
    "See how Center Grove High School Science National Honor Society serves the community through science outreach, member events, and hands-on learning.",
  applicationName: "Center Grove Science NHS",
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
    images: [
      {
        url: "/photos/events/Fall_Fest_Table-25-26/IMG_2256.JPG",
        alt: "Center Grove Science NHS members sharing hands-on science",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Science National Honor Society | Center Grove High School",
    description:
      "Science outreach, service, and member events from Center Grove High School Science NHS.",
    images: ["/photos/events/Fall_Fest_Table-25-26/IMG_2256.JPG"],
  },
};

// Editorial content is validated at request time instead of making a code build
// depend on the current state of an external Supabase project. The individual
// content loaders remain cached and tagged for fast, targeted refreshes.
export const instant = false;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await connection();

  return (
    <html
      lang="en"
      className={`${displayFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLdScript data={buildOrganizationJsonLd()} />
        <ScrollReveal />
        {children}
        <NewsletterPopup />
        {process.env.VERCEL ? <Analytics /> : null}
        {process.env.VERCEL ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
