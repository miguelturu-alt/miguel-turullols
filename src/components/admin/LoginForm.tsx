"use client";

import { useActionState, useState } from "react";
import { login, type FormState } from "@/lib/auth/actions";
import { inputCls, labelCls, primaryBtnCls } from "./styles";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  // Controlado: React 19 vacía el formulario tras cada envío, y así el email no se pierde si falla.
  const [email, setEmail] = useState("");

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="email" className={labelCls}>Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
      </div>
      <div>
        <label htmlFor="password" className={labelCls}>Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={inputCls}
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${primaryBtnCls} w-full`}>
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
