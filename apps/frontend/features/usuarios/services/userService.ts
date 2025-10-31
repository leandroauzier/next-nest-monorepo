const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"; // porta do Nest

export interface SafeUser {
  id: string;
  nome: string;
  email: string;
  perfil: string;
  deletadoEm: string | null;
}

export async function getUsers(): Promise<SafeUser[]> {
  const res = await fetch(`${API_URL}/usuarios`, { credentials: "include" });
  if (!res.ok) throw new Error("Erro ao buscar usuários");
  return res.json();
}

export async function deleteUser(id: string) {
  const res = await fetch(`${API_URL}/usuarios/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Erro ao deletar usuário");
}

export async function softDeleteUser(id: string) {
  const res = await fetch(`${API_URL}/usuarios/${id}/disable`, { method: "PATCH" });
  if (!res.ok) throw new Error("Erro ao desabilitar usuário");
}

export async function restoreUser(id: string) {
  const res = await fetch(`${API_URL}/usuarios/${id}/restore`, { method: "PATCH" });
  if (!res.ok) throw new Error("Erro ao restaurar usuário");
}
