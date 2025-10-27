import path from "path";
import dotenv from "dotenv";
import { PrismaClient } from "../../../packages/prisma/generated/client";

// 🔹 Força carregar o .env da raiz do monorepo (caso o frontend não enxergue)
dotenv.config({ path: path.resolve(process.cwd(), "../../.env") });

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["warn", "error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

console.log("✅ Prisma conectado com DATABASE_URL:", process.env.DATABASE_URL);
