import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // GitHub Pages only serves files, so every page is built ahead of time into `out/`.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
