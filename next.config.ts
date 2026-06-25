import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [25, 50, 75, 90, 100],
  },
  // Next.js config for local network access
  allowedDevOrigins: ['192.168.56.1'],
};

export default nextConfig;
