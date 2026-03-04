import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ['images.unsplash.com', 'plus.unsplash.com', 'media.istockphoto.com'],
  },
};

export default nextConfig;
