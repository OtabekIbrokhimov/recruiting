import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Marketing site + mutable lead API — keep routing simple */
  cacheComponents: false,
  devIndicators: false,
  serverExternalPackages: ["@electric-sql/pglite"],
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
