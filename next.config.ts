import type { NextConfig } from "next";

const noindexHeader = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/index", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/sahyadri-smiles", headers: noindexHeader },
      { source: "/sahyadri-smiles/:path*", headers: noindexHeader },
      { source: "/kesar-kitchen", headers: noindexHeader },
      { source: "/kesar-kitchen/:path*", headers: noindexHeader },
      { source: "/indigo-loom", headers: noindexHeader },
      { source: "/indigo-loom/:path*", headers: noindexHeader },
    ];
  },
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
