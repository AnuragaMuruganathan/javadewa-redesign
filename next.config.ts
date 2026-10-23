import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first, WebP fallback; fewer widths means fewer optimized variants cached on Vercel
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  poweredByHeader: false,
};

export default nextConfig;
