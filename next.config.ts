import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve the files in public/images as they are. The built-in resizer needs
    // extra setup on Cloudflare, and these images are already compressed WebP.
    unoptimized: true,
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
