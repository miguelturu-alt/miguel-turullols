import Link from "next/link";

const CARDS = [
  { href: "/admin/bloques", title: "Textos e imágenes", text: "Home, páginas internas, menú, footer y tema." },
  { href: "/admin/noticias", title: "Noticias", text: "Crear, editar y publicar noticias." },
  { href: "/admin/libros", title: "Libros", text: "Portadas, descripciones, enlaces y PDF del capítulo." },
  { href: "/admin/mitologias", title: "Mitologías", text: "Las categorías de /libros." },
  { href: "/admin/personajes", title: "Personajes", text: "Fichas, rasgos y destacados de la home." },
  { href: "/admin/curiosidades", title: "Curiosidades", text: "Las curiosidades griegas y nórdicas del día." },
  { href: "/admin/cuenta", title: "Cuenta", text: "Cambiar la contraseña." },
];

export default function AdminHome() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-myth-700 dark:text-night-300 mb-6">
        Panel de administración
      </h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CARDS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="block p-5 rounded-2xl bg-white dark:bg-night-900
              ring-1 ring-parchment-200 dark:ring-night-700 shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="font-display text-lg font-bold text-myth-700 dark:text-night-200">{c.title}</h2>
            <p className="mt-1 text-sm text-parchment-700 dark:text-night-300">{c.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
