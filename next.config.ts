import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",        // ← Static HTML export for shared hosting
  trailingSlash: true,     // ← Creates index.html files in subdirs (needed for shared hosting)
  images: {
    unoptimized: true,     // ← Required for static export (no Next.js image server)
  },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
