import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  // Old public slugs (the projects were briefly shown as "demo 1–4").
  async redirects() {
    const old: [string, string][] = [["demo-1", "ponente"], ["demo-2", "vyro"], ["demo-3", "vetta"], ["demo-4", "nova"]];
    return old.map(([from, to]) => ({ source: `/:lang/work/${from}`, destination: `/:lang/work/${to}`, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
