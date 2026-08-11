import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // 静的ホスティングでは Image Optimization API が使えないため
  images: { unoptimized: true },
};

export default nextConfig;
