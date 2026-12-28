import type { NextConfig } from "next";

const noindexHeader = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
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
