import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/crs",
  images: { unoptimized: true },
};

export default nextConfig;
