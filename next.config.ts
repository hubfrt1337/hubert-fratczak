import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Statyczny eksport do folderu out/ — hosting na Cloudflare (Workers, pliki statyczne), bez serwera.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
