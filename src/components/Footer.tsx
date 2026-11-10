import Link from "next/link";
import type { BlockMap } from "@/lib/content/types";
import { EditButton } from "@/components/admin/EditButton";

export function Footer({ content }: { content: BlockMap["site.footer"] }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative py-12 px-4
        bg-parchment-100 dark:bg-night-900
        border-t border-parchment-200 dark:border-night-700
        transition-colors duration-300"
      role="contentinfo"
    >
      <EditButton title="Pie de página" sections={[{ label: "Pie", kind: "block", key: "site.footer" }]} className="absolute top-3 right-3" />
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-display text-xl font-bold text-myth-600 dark:text-night-300 mb-2">
          {content.title}
        </p>
        <p className="text-sm text-parchment-700 dark:text-night-300">
          © {currentYear} {content.copyrightHolder}. {content.rights}
          {/* Acceso discreto para el autor: mismo color que el texto, sin aspecto de botón. */}
          <span aria-hidden="true" className="mx-1.5 opacity-60">·</span>
          <Link
            href="/admin"
            prefetch={false}
            rel="nofollow"
            aria-label="Acceso para el autor"
            className="rounded-sm underline-offset-4 decoration-transparent hover:underline hover:decoration-current
              focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-myth-400
              transition-[text-decoration-color] duration-200"
          >
            Acceso
          </Link>
        </p>
        <p className="mt-2 text-xs text-parchment-700 dark:text-night-400">{content.tagline}</p>
      </div>
    </footer>
  );
}
