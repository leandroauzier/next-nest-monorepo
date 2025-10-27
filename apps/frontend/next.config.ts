import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Outras configs que quiser manter
  reactStrictMode: true,

  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      // Alias locais
      "@frontend": path.resolve(__dirname),
      // Alias para o package Prisma compartilhado
      "@prisma": path.resolve(__dirname, "../../packages/prisma"),
      "@next-nest-monorepo/prisma": path.resolve(__dirname, "../../packages/prisma"),
    };

    return config;
  },
};

export default nextConfig;
