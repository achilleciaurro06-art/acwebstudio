import type { NextConfig } from "next";

// Security headers for every page. The CSP keeps everything on this domain
// ('unsafe-inline' is needed by Next's inline bootstrap scripts; vercel.live is the preview toolbar).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://vercel.live`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://vercel.live wss://ws-us3.pusher.com",
  "frame-src https://vercel.live",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const security = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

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
      { source: "/:path*", headers: security },
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
