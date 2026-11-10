import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";

export default function AccountPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-myth-700 dark:text-night-300 mb-6">Cuenta</h1>
      <div className="p-6 rounded-2xl bg-white dark:bg-night-900 ring-1 ring-parchment-200 dark:ring-night-700">
        <h2 className="font-display text-lg font-bold text-myth-700 dark:text-night-200 mb-4">
          Cambiar la contraseña
        </h2>
        <ChangePasswordForm />
      </div>
    </div>
  );
}
