import type { NextConfig } from "next";

/** Static-export config for GitHub Pages / Netlify (no server required). */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // Hide the Next.js "N" dev indicator badge (bottom-left)
  devIndicators: false,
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
