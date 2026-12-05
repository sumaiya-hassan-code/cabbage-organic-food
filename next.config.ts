import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cabbage-organic-food",
  assetPrefix: "/cabbage-organic-food/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;