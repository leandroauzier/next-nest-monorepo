import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

// Permissões por perfil
const rolePermissions: Record<string, string[]> = {
  DESENVOLVEDOR: ["/perfil", "/usuarios", "/desenvolvedor"],
  ADMINISTRADOR: ["/perfil", "/usuarios"],
  USUARIO: ["/perfil"],
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1️⃣ Lê o token do cookie
  const token = req.cookies.get("access_token")?.value;

  // 2️⃣ Verifica se rota é protegida
  const isProtected = Object.values(rolePermissions)
    .flat()
    .some((route) => pathname.startsWith(route));

  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (!token) {
    return NextResponse.next();
  }

  try {
    // 3️⃣ Decodifica o JWT vindo do Nest (sem depender de next-auth)
    const decoded = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);
    const perfil = (decoded as any)?.perfil?.toUpperCase() || "USUARIO";

    // 4️⃣ Verifica se o perfil pode acessar a rota
    const allowedRoutes = rolePermissions[perfil] ?? [];
    const isAllowed = allowedRoutes.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    if (!isAllowed) {
      return NextResponse.redirect(new URL("/403", req.url));
    }

    return NextResponse.next();
  } catch (err) {
    console.error("❌ Erro ao validar token:", err);
    // Token inválido → redireciona para login
    const url = new URL("/login", req.url);
    url.searchParams.set("expired", "true");
    return NextResponse.redirect(url);
  }
}

// Aplica só nas rotas protegidas
export const config = {
  matcher: ["/perfil/:path*", "/usuarios/:path*", "/desenvolvedor/:path*"],
};
