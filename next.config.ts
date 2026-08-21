import type { NextConfig } from "next";

// This site is deployed as a fully static export to GitHub Pages, served
// from the custom domain trevordmartin.com (see /public/CNAME).
// Because a custom apex domain is used, no basePath/assetPrefix is needed —
// the site is served from the domain root, exactly like a normal Next.js app.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // GitHub Pages has no image optimization server, so images must be
    // pre-optimized / served as-is.
    unoptimized: true,
  },
  // Produces /about/index.html instead of /about.html, which matches how
  // GitHub Pages (and most static hosts) expect folders to resolve.
  trailingSlash: true,
};

export default nextConfig;
