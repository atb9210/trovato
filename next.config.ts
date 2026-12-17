import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // playwright-core carica browsers.json a runtime: il tracciamento di Vercel non lo vede
  outputFileTracingIncludes: {
    "/api/tick": ["./node_modules/playwright-core/**"],
    "/nuova": ["./node_modules/playwright-core/**"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
