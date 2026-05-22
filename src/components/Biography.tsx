"use client";

import Link from "next/link";
import { useSectionInView } from "@/hooks/useSectionInView";

export function Biography() {
  const [ref, isInView] = useSectionInView({ threshold: 0.1 });

  return (
    <section
      id="sobre-el-autor"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 sm:py-32 px-4
        bg-parchment-50 dark:bg-night-950 transition-colors duration-300"
      aria-labelledby="bio-heading"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div
          className={isInView ? "animate-fade-in" : "opacity-0"}
        >
          <h2
            id="bio-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
              text-myth-700 dark:text-night-300 mb-6"
          >
            Sobre el autor
          </h2>

          {/* Decorative divider */}
          <div className="mb-8 flex items-center gap-3" aria-hidden="true">
            <div className="h-px flex-1 bg-gradient-to-r from-myth-300/0 via-myth-300 to-myth-300/0 dark:via-night-500" />
            <span className="text-2xl">🏛️</span>
            <div className="h-px flex-1 bg-gradient-to-r from-myth-300/0 via-myth-300 to-myth-300/0 dark:via-night-500" />
          </div>

          <p className="text-lg sm:text-xl leading-relaxed text-parchment-800 dark:text-night-200 mb-10">
            Periodista, padre y eterno enamorado de la Historia.{" "}
            <strong>Un narrador que acerca las grandes leyendas del mundo a los más pequeños.</strong>{" "}
            Desde las aventuras de Odiseo hasta los misterios de los dioses nórdicos, Miguel Turullols
            transforma los mitos en historias que atrapan, emocionan y despiertan la curiosidad de los
            jóvenes lectores.
          </p>

          <Link
            href="/autor"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold
              bg-myth-600 hover:bg-myth-700 text-white
              dark:bg-night-700 dark:hover:bg-night-600 dark:text-night-100
              shadow-lg hover:shadow-xl transition-all duration-300
              focus:outline-none focus:ring-2 focus:ring-myth-500 focus:ring-offset-2"
          >
            Ver Autor
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
