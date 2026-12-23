import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The homepage is a static file (public/home.html); the live feed is at /news.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/home.html" }], afterFiles: [], fallback: [] };
  },
};

export default nextConfig;
