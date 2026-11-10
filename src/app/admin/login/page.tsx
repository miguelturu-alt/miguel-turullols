import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth/guard";
import { LoginForm } from "@/components/admin/LoginForm";

export default async function AdminLoginPage() {
  if (await getAdmin()) redirect("/admin");

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-8 pb-16 bg-parchment-50 dark:bg-night-950">
      <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-night-900 shadow-xl ring-1 ring-parchment-200 dark:ring-night-700 p-8">
        <h1 className="font-display text-2xl font-bold text-myth-700 dark:text-night-300 mb-1">
          Administración
        </h1>
        <p className="text-sm text-parchment-700 dark:text-night-400 mb-6">
          Inicia sesión para editar el contenido de la web.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
