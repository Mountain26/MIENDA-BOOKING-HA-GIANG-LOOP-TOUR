import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: pages ? "export" : "standalone",
  basePath,
  ...(pages ? { trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
