import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Allow external image sources if needed in future
    remotePatterns: [],
  },
};

export default nextConfig;
