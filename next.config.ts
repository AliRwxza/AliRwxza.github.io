import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // If deploying to a project page (e.g., https://username.github.io/repo), 
  // set NEXT_PUBLIC_BASE_PATH to "/repo" in your build command or github actions.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
