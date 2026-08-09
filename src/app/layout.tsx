import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ScrollReveal } from "@/components/scroll-reveal";
import { NewsletterPopup } from "@/components/newsletter-signup";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const displayFont = Instrument_Serif({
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} h-full antialiased`}
      suppressHydrationWarning
    >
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
