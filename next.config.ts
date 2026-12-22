import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/me", destination: "/me.html" }];
  },
  async redirects() {
    const to = (destination: string) => (source: string) => ({
      source,
      destination,
      permanent: true,
    });
    return [
      ...["/work", "/portfolio", "/recommendations"].map(to("/resume")),
      ...["/articles", "/contact", "/games"].map(to("/")),
    ];
  },
};

export default nextConfig;
