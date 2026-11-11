import Link from "next/link";
import { EditButton } from "@/components/admin/EditButton";
import type { Metadata } from "next";
import { RichText } from "@/components/RichText";
import { getBlock, getMythologies } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Libros — Miguel Turullols",
  description:
    "Descubre las aventuras mitológicas de Miguel Turullols. La Odisea y Mareticles, una adaptación infantil del clásico griego para jóvenes lectores.",
};

export default async function LibrosPage() {
  const [content, mythologies] = await Promise.all([getBlock("page.books"), getMythologies()]);

  return (
    <div
      className="relative min-h-screen bg-parchment-50 dark:bg-night-950 pt-6 md:pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <EditButton
        title="Libros"
        sections={[{ label: "Texto", kind: "block", key: "page.books" }, { label: "Mitologías", kind: "collection", name: "mythologies" }]}
        className="absolute top-4 md:top-24 right-4"
      />
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/#libros"
          className="inline-flex items-center gap-2 text-sm font-medium
            text-myth-600 dark:text-night-400
            hover:text-myth-800 dark:hover:text-night-200
            transition-colors mb-12"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          Volver al inicio
        </Link>

        {/* Page heading */}
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-myth-700 dark:text-night-300 mb-12">
          {content.title}
        </h1>

        {/* Introductory text */}
        <RichText
          html={content.body}
          className="text-parchment-800 dark:text-night-200 text-base sm:text-lg leading-relaxed"
        />

        {/* Divider */}
        <div className="mt-16 flex items-center gap-4" aria-hidden="true">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-parchment-300 dark:via-night-700 to-transparent" />
          <span className="text-2xl">🏛️</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-parchment-300 dark:via-night-700 to-transparent" />
        </div>

        {/* Mythology category buttons */}
        {mythologies.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-myth-700 dark:text-night-300 text-center mb-10">
              {content.chooseTitle}
            </h2>

            <div className="grid sm:grid-cols-3 gap-6">
              {mythologies.map((m) =>
                m.status === "available" ? (
                  <Link
                    key={m.id}
                    href={`/libros/${m.slug}`}
                    className="group flex flex-col items-center gap-4 p-8 rounded-2xl
                      bg-white dark:bg-night-800
                      ring-2 ring-myth-300 dark:ring-myth-700
                      shadow-lg hover:shadow-2xl
                      hover:ring-myth-500 dark:hover:ring-myth-500
                      transform hover:-translate-y-1
                      transition-all duration-300"
                  >
                    <span className="text-5xl" aria-hidden="true">{m.emoji}</span>
                    <span className="font-display text-lg font-bold text-myth-700 dark:text-night-200 text-center">
                      {m.name}
                    </span>
                    <span
                      className="text-xs px-3 py-1 rounded-full font-semibold
                        bg-forest-100 dark:bg-forest-900/40
                        text-forest-700 dark:text-forest-300"
                    >
                      Disponible
                    </span>
                  </Link>
                ) : (
                  <button
                    key={m.id}
                    disabled
                    aria-disabled="true"
                    className="flex flex-col items-center gap-4 p-8 rounded-2xl
                      bg-parchment-100/60 dark:bg-night-800/50
                      ring-1 ring-parchment-200 dark:ring-night-700
                      opacity-55 cursor-not-allowed
                      transition-all duration-300"
                  >
                    <span className="text-5xl" aria-hidden="true">{m.emoji}</span>
                    <span className="font-display text-lg font-bold text-parchment-700 dark:text-night-400 text-center">
                      {m.name}
                    </span>
                    <span
                      className="text-xs px-3 py-1 rounded-full font-semibold
                        bg-parchment-200 dark:bg-night-700
                        text-parchment-700 dark:text-night-400"
                    >
                      Próximamente
                    </span>
                  </button>
                ),
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
