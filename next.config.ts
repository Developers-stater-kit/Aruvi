import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Do not write tool files (AGENTS.md) into the project on `next dev`.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // AVIF first, WebP as the fallback (handoff 9.4). Sources are WebP masters.
    formats: ["image/avif", "image/webp"],
    // Widths from 9.4, plus the three board widths. Sources are never enlarged.
    deviceSizes: [390, 480, 768, 820, 1080, 1440, 1920],
    imageSizes: [96, 132, 220, 300],
    qualities: [75, 85, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
