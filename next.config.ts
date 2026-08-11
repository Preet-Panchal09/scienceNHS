import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./src/lib/security-headers";

const isDevelopment = process.env.NODE_ENV === "development";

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
    ];
  },
};

export default nextConfig;
