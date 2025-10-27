import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  env: {
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || "http://localhost:3000",
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || "dev-secret",
    DATABASE_URL: process.env.DATABASE_URL, // ✅ adiciona isso
  },

  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@frontend": path.resolve(__dirname),
      "@prisma": path.resolve(__dirname, "../../packages/prisma"),
      "@next-nest-monorepo/prisma": path.resolve(__dirname, "../../packages/prisma"),
    };

    return config;
  },
};

export default nextConfig;
