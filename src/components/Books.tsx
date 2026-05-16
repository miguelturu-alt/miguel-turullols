"use client";

import Link from "next/link";
import { useSectionInView } from "@/hooks/useSectionInView";

export function Books() {
  const [ref, isInView] = useSectionInView({ threshold: 0.05 });

  return (
    <section
      id="libros"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 sm:py-32 px-4
        bg-parchment-100/50 dark:bg-night-900/50 transition-colors duration-300"
      aria-labelledby="books-heading"
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className={isInView ? "animate-fade-in" : "opacity-0"}>
          <span className="text-4xl mb-4 block" aria-hidden="true">📚</span>
          <h2
            id="books-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
              text-myth-700 dark:text-night-300"
          >
            Libros
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-parchment-700 dark:text-night-300">
            Las historias antiguas vuelven a cobrar vida para nuevas generaciones. Mitos y
            aventuras de Grecia, Roma y los grandes imperios del pasado, adaptados con todo el
            cariño del mundo para que los jóvenes lectores de hoy puedan vivirlos por primera
            vez… y los mayores volver a enamorarse de ellos.
          </p>
          <p className="mt-4 text-base leading-relaxed text-parchment-700 dark:text-night-400">
            Héroes despistados, diosas impacientes, monstruos terroríficos y compañeros de viaje
            que nadie esperaba. La gran aventura está a punto de empezar.
          </p>

          <Link
            href="/libros"
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-2xl
              font-semibold text-base
              bg-myth-500 dark:bg-night-500 text-white
              hover:bg-myth-600 dark:hover:bg-night-600
              shadow-lg hover:shadow-xl
              transform hover:-translate-y-0.5
              transition-all duration-200"
          >
            Descubrir los libros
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
