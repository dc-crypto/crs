import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/villa-concierge",
  images: { unoptimized: true },
};

export default nextConfig;
