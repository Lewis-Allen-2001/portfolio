import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website to out/. The GitHub Pages workflow sets
// NEXT_PUBLIC_BASE_PATH=/portfolio because the site lives at lewis-allen-2001.github.io/portfolio.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
