import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  agentRules: false,
  experimental: {
    agentUpgrade: false
  },
  // static export config
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/conscious',
  trailingSlash: true
};

export default nextConfig;
