// apps/frontend/features/auth/services/authService.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Faz login chamando a API NestJS e salva o token JWT em cookie.
 */
export async function login(email: string, senha: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  });

  if (!res.ok) {
    throw new Error("Credenciais inválidas");
  }

  const { token } = await res.json();

  // Salva o JWT em cookie acessível pelo middleware
  document.cookie = `access_token=${token}; path=/; secure; samesite=lax`;

  return token;
}

export function logout() {
  document.cookie =
    "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}
