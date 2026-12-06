import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
