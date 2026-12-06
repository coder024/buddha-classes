import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static HTML export -> ./out (served by Render Static Site)
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
