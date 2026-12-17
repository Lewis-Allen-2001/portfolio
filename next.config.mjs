/** @type {import('next').NextConfig} */
// Static export: `npm run build` writes a plain website to out/, which can be hosted free on Vercel, Netlify or
// GitHub Pages. No server or database needed.
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
