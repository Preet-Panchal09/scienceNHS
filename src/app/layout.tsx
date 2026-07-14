import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ScrollReveal } from "@/components/scroll-reveal";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Science National Honor Society | Center Grove High School",
    template: "%s | Science NHS",
  },
  description:
    "See how Center Grove High School Science National Honor Society serves the community through science outreach, member events, and hands-on learning.",
  applicationName: "Center Grove Science NHS",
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
        {process.env.VERCEL ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
