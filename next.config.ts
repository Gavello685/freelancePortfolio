import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  transpilePackages: ["next-mdx-remote"],
  serverExternalPackages: ["@react-pdf/renderer"],
};

export default nextConfig;
