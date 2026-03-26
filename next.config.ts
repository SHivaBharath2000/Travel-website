import type { NextConfig } from "next";

const nextConfig = {
  reactCompiler: true,
  // TypeScript error vandhalum build stop aagadhu
  typescript: {
    ignoreBuildErrors: true,
  },
  // ESLint warnings-a ignore panna
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;