import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
  images: {
    qualities: [75, 90],
    formats: ['image/webp']
  },
  experimental: {
    optimizePackageImports: ['cloudinary']
  }
};

export default nextConfig;
