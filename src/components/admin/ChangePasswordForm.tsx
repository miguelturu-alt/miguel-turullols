"use client";

import { useActionState } from "react";
import { changePassword, type FormState } from "@/lib/auth/actions";
import { inputCls, labelCls, primaryBtnCls } from "./styles";

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(changePassword, {});

  return (
    <form action={action} className="space-y-5 max-w-md">
      <div>
        <label htmlFor="current" className={labelCls}>Contraseña actual</label>
        <input id="current" name="current" type="password" required autoComplete="current-password" className={inputCls} />
      </div>
      <div>
        <label htmlFor="next" className={labelCls}>Contraseña nueva</label>
        <input id="next" name="next" type="password" required minLength={10} autoComplete="new-password" className={inputCls} />
        <p className="mt-1 text-xs text-parchment-600 dark:text-night-400">Mínimo 10 caracteres.</p>
      </div>
      <div>
        <label htmlFor="confirm" className={labelCls}>Repite la contraseña nueva</label>
        <input id="confirm" name="confirm" type="password" required autoComplete="new-password" className={inputCls} />
      </div>
      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">{state.error}</p>
      )}
      {state.ok && (
        <p role="status" className="text-sm font-medium text-forest-700 dark:text-forest-300">
          Contraseña actualizada.
        </p>
      )}
      <button type="submit" disabled={pending} className={primaryBtnCls}>
        {pending ? "Guardando…" : "Cambiar contraseña"}
      </button>
    </form>
  );
}
