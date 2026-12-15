import Image from "next/image";
import Link from "next/link";
import { EditButton } from "@/components/admin/EditButton";
import type { Metadata } from "next";
import { canOptimize, safeSrc } from "@/lib/content/image";
import { getBlock, getCharacters } from "@/lib/content/queries";
import { PersonalityQuiz } from "@/components/PersonalityQuiz";

export const metadata: Metadata = {
  title: "Personajes — Miguel Turullols",
  description:
    "Conoce a los protagonistas del gran viaje de regreso a Ítaca: Odiseo, Mareticles, Atenea, Polifemo, Circe y Poseidón.",
};

export default async function PersonajesPage() {
  const [content, characters] = await Promise.all([getBlock("page.characters"), getCharacters()]);

  return (
    <div
      className="relative min-h-screen bg-parchment-50 dark:bg-night-950 pt-6 md:pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <EditButton
        title="Personajes"
        sections={[{ label: "Texto", kind: "block", key: "page.characters" }, { label: "Personajes", kind: "collection", name: "characters" }]}
        className="absolute top-4 md:top-24 right-4"
      />
      <div className="max-w-4xl mx-auto">
        {/* Back link */}
        <Link
          href="/#personajes"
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
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-myth-700 dark:text-night-300 mb-4">
          {content.title}
        </h1>
        <p className="text-parchment-700 dark:text-night-300 text-lg mb-14">{content.subtitle}</p>

        {/* Characters grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {characters.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-parchment-200 dark:border-night-700
                bg-white dark:bg-night-900
                shadow-sm hover:shadow-md transition-shadow duration-200
                p-6 flex flex-col gap-4"
            >
              {/* Emoji / image & name */}
              <div className="flex items-center gap-4">
                {c.imageUrl ? (
                  <span className="relative w-14 h-14 rounded-xl overflow-hidden bg-parchment-100 dark:bg-night-800 shrink-0">
                    <Image
                      src={safeSrc(c.imageUrl)}
                      unoptimized={!canOptimize(c.imageUrl)}
                      alt={c.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </span>
                ) : (
                  <span
                    className="text-4xl w-14 h-14 flex items-center justify-center
                      rounded-xl bg-parchment-100 dark:bg-night-800 shrink-0"
                    aria-hidden="true"
                  >
                    {c.emoji}
                  </span>
                )}
                <div>
                  <h2 className="font-display text-xl font-bold text-myth-700 dark:text-night-200">
                    {c.name}
                  </h2>
                  <p className="text-sm text-parchment-700 dark:text-night-400">{c.role}</p>
                </div>
              </div>

              {/* Traits */}
              {c.traits.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {c.traits.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full font-medium
                        bg-myth-100 text-myth-700
                        dark:bg-night-700 dark:text-night-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <p className="text-sm leading-relaxed text-parchment-700 dark:text-night-300 flex-1">
                {c.description}
              </p>
            </div>
          ))}
        </div>

        {/* Personality test */}
        <section id="test" className="mt-20 scroll-mt-28">
          <PersonalityQuiz />
        </section>
      </div>
    </div>
  );
}
