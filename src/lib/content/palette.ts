/** Paleta fija de colores para las noticias (etiqueta de categoría + degradado de la imagen). */
export const NEWS_COLORS = {
  amber: {
    label: "Ámbar",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    gradient: "from-amber-400 via-orange-500 to-red-600",
  },
  blue: {
    label: "Azul",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
    gradient: "from-blue-400 via-blue-600 to-indigo-700",
  },
  purple: {
    label: "Morado",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
    gradient: "from-purple-500 via-violet-600 to-purple-900",
  },
  forest: {
    label: "Verde",
    badge: "bg-forest-100 text-forest-700 dark:bg-forest-900/40 dark:text-forest-300",
    gradient: "from-forest-400 via-emerald-600 to-teal-700",
  },
  rose: {
    label: "Rosa",
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
    gradient: "from-rose-400 via-pink-500 to-fuchsia-600",
  },
} as const;

export type NewsColor = keyof typeof NEWS_COLORS;

export function newsColor(key: string) {
  return NEWS_COLORS[key as NewsColor] ?? NEWS_COLORS.blue;
}
