"use client";

import Button from "@frontend/components/ui/Button";
import { LoginSchema } from "@frontend/lib/schema/auth";
import { formatZodErrors } from "@frontend/lib/schema/zodHelpers/zodErrorFormatter";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Swal from "sweetalert2";
import { login } from "../services/authService";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const result = LoginSchema.safeParse({ email, password });
    if (!result.success) {
      const error = formatZodErrors(result.error);
      Swal.fire({
        icon: "error",
        title: "Erro de validação",
        html: `
          <ul style="text-align:left">
            ${error.properties?.email?.errors.map((msg) => `<li>${msg}</li>`).join("") ?? ""}
            ${error.properties?.password?.errors.map((msg) => `<li>${msg}</li>`).join("") ?? ""}
          </ul>
        `,
      });
      return;
    }

    try {
      await login(email, password);

      Swal.fire({
        icon: "success",
        title: "Login realizado com sucesso!",
        timer: 1500,
        showConfirmButton: false,
      });

      router.push("/dashboard");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Erro ao entrar",
        text: "Email ou senha incorretos",
        timer: 3000,
        showConfirmButton: false,
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          type="email"
          value={email}
          placeholder="Seu email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-3 py-2 rounded-md"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Senha</label>
        <input
          type="password"
          value={password}
          placeholder="Sua senha"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border px-3 py-2 rounded-md"
        />
      </div>

      <Button
        label="Entrar"
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      />
    </form>
  );
}
