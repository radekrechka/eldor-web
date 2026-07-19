import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_ACTIONS === "true" ? "/eldor-web" : undefined,
  assetPrefix: process.env.GITHUB_ACTIONS === "true" ? "/eldor-web/" : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.GITHUB_ACTIONS === "true" ? "/eldor-web" : "",
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
