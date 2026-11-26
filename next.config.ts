import type { NextConfig } from "next";

const noStore = [{ key: "Cache-Control", value: "private, no-store" }];

const nextConfig: NextConfig = {
  devIndicators: false,
  // The dev file cache kept serving old CSS and modules on Windows after edits.
  experimental: { turbopackFileSystemCacheForDev: false },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Pages and API responses with personal data must not be kept by the browser or a proxy,
  // so the back button after logging out cannot show them again.
  async headers() {
    return [
      "/api/:path*",
      "/letters/:path*",
      "/letters",
      "/account",
      "/admin/:path*",
      "/admin",
    ].map((source) => ({ source, headers: noStore }));
  },
};

export default nextConfig;
