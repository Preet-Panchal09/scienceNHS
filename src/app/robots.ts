import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    // The private content desk is noindex and is intentionally absent here.
    // Publishing its path in this file would advertise the unlisted URL.
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
