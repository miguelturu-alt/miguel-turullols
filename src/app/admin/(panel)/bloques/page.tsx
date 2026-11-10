import Link from "next/link";
import { BLOCKS } from "@/lib/content/fields";

export default function BlocksIndex() {
  const groups = ["Home", "Páginas", "Sitio"] as const;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-myth-700 dark:text-night-300 mb-2">
        Textos e imágenes
      </h1>
      <p className="text-sm text-parchment-700 dark:text-night-300 mb-8">
        Elige qué quieres cambiar. También puedes editar directamente sobre la web con el «Modo edición».
      </p>
      {groups.map((group) => (
        <section key={group} className="mb-8">
          <h2 className="font-display text-xl font-bold text-myth-700 dark:text-night-200 mb-3">{group}</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {BLOCKS.filter((b) => b.group === group).map((b) => (
              <li key={b.key} className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-night-900 ring-1 ring-parchment-200 dark:ring-night-700">
                <Link href={`/admin/bloques/${b.key}`} className="font-semibold text-myth-700 dark:text-night-100 hover:underline">
                  {b.label}
                </Link>
                <Link href={b.path} className="text-xs text-parchment-600 dark:text-night-400 hover:underline whitespace-nowrap">
                  Ver en la web
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
