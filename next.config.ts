import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Accept the Formspree ID under either name, and expose it to the browser.
  env: {
    NEXT_PUBLIC_FORMSPREE_ID: process.env.NEXT_PUBLIC_FORMSPREE_ID || process.env.NEXT_FORMSPREE_ID || "",
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
