import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/komplcld1",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
