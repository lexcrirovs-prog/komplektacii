import type { NextConfig } from "next";

const rawBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "/komplcld2";
const basePath = rawBasePath === "/" ? undefined : rawBasePath.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  ...(basePath ? { basePath } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
