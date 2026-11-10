import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth/guard";
import { logout } from "@/lib/auth/actions";
import { secondaryBtnCls } from "@/components/admin/styles";

const NAV = [
  { href: "/admin", label: "Inicio" },
  { href: "/admin/bloques", label: "Textos e imágenes" },
  { href: "/admin/noticias", label: "Noticias" },
  { href: "/admin/libros", label: "Libros" },
  { href: "/admin/mitologias", label: "Mitologías" },
  { href: "/admin/personajes", label: "Personajes" },
  { href: "/admin/curiosidades", label: "Curiosidades" },
  { href: "/admin/cuenta", label: "Cuenta" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  // Segunda barrera: el proxy ya redirige, pero aquí se vuelve a comprobar la sesión.
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-8 pb-24 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-parchment-700 dark:text-night-300">
            Sesión: <strong>{admin.email}</strong>
          </p>
          <div className="flex gap-2">
            <Link href="/" className={secondaryBtnCls}>Ver la web</Link>
            <form action={logout}>
              <button type="submit" className={secondaryBtnCls}>Salir</button>
            </form>
          </div>
        </div>

        <nav aria-label="Administración" className="flex flex-wrap gap-2 mb-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-lg text-sm font-medium
                bg-white dark:bg-night-800 text-myth-700 dark:text-night-200
                ring-1 ring-parchment-200 dark:ring-night-700
                hover:bg-parchment-100 dark:hover:bg-night-700 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {children}
      </div>
    </div>
  );
}
