import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages: `npm run build` writes the whole site to ./out,
 * which .github/workflows/deploy.yml publishes. No server runs, so there are no
 * server actions, API routes or image optimisation.
 */
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ["@tabler/icons-react", "framer-motion"],
    // Put the (small) stylesheet inside each page so it doesn't block the first paint.
    inlineCss: true,
  },
};

export default nextConfig;
