"use client";

import Link from "next/link";
import { useSectionInView } from "@/hooks/useSectionInView";

export function News() {
  const [ref, isInView] = useSectionInView({ threshold: 0.05 });

  return (
    <section
      id="noticias"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 sm:py-32 px-4
        bg-parchment-100/50 dark:bg-night-900/50 transition-colors duration-300"
      aria-labelledby="news-heading"
    >
      <div className="relative max-w-3xl mx-auto text-center">
        <div className={isInView ? "animate-fade-in" : "opacity-0"}>
          <span className="text-4xl mb-4 block" aria-hidden="true">📰</span>
          <h2
            id="news-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
              text-myth-700 dark:text-night-300"
          >
            Noticias
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-parchment-700 dark:text-night-300">
            El mundo de la mitología no descansa. Desde adaptaciones cinematográficas de los
            grandes clásicos hasta iniciativas que acercan los mitos a las aulas, hay siempre
            algo emocionante que contar.
          </p>
          <p className="mt-4 text-base leading-relaxed text-parchment-700 dark:text-night-400">
            Aquí recojo las noticias y novedades del universo mitológico que merecen ser
            compartidas con todos los que, como yo, sienten que estas historias nunca pasan de moda.
          </p>

          <Link
            href="/noticias"
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-2xl
              font-semibold text-base
              bg-myth-500 dark:bg-night-500 text-white
              hover:bg-myth-600 dark:hover:bg-night-600
              shadow-lg hover:shadow-xl
              transform hover:-translate-y-0.5
              transition-all duration-200"
          >
            Ver todas las noticias
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
