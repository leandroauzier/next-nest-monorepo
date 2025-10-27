import { prisma } from "@next-nest-monorepo/prisma";

export async function login({ email, password }: { email: string; password: string }) {
  return prisma.usuario.findUnique({
    where: { email },
  });
}
