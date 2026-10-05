import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./src/lib/security-headers";

const isDevelopment = process.env.NODE_ENV === "development";

/** Public media must be embeddable in newsletters and other third-party clients. */
const publicMediaCorpHeader = {
  key: "Cross-Origin-Resource-Policy",
  value: "cross-origin",
} as const;

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    qualities: [85],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: buildSecurityHeaders(isDevelopment),
      },
      // Override site-wide same-origin CORP so email clients can fetch these files.
      {
        source: "/photos/:path*",
        headers: [publicMediaCorpHeader],
      },
      {
        source: "/journals/:path*",
        headers: [publicMediaCorpHeader],
      },
    ];
  },
};

export default nextConfig;
