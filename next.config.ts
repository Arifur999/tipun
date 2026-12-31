import type { NextConfig } from "next";
import { PAPER_HEADERS, PAPER_PATH, securityHeaders } from "./src/lib/securityHeaders";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // The development log would print what people type into forms, passwords included
  logging: { serverFunctions: false },
  experimental: {
    // A list of 10,000 people with Bangla names
    serverActions: { bodySizeLimit: "3mb" },
    // The root layout sits under [lang], so addresses that match nothing need a 404 page of their own
    globalNotFound: true,
    // Next.js would guess that /pricing is the home page in a language called "pricing" and load that ahead of a click
    optimisticRouting: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers: async () => [
    { source: "/:path*", headers: securityHeaders(process.env.NODE_ENV === "production") },
    { source: PAPER_PATH, headers: PAPER_HEADERS },
  ],
};

export default nextConfig;
