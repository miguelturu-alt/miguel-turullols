import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "La Odisea y Mareticles — Mitología Griega | Miguel Turullols",
  description:
    "La Odisea y Mareticles: adaptación infantil del clásico griego de Miguel Turullols. El gran viaje de Odiseo acompañado de su mejor amiga Mareticles, rumbo a Ítaca.",
};

export default function MitologiaGriegaPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Back link */}
        <Link
          href="/libros"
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
          Volver a Libros
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Book cover placeholder */}
          <div className="flex justify-center md:sticky md:top-28">
            <div
              className="relative w-64 h-96 rounded-2xl overflow-hidden shadow-2xl
                bg-gradient-to-br from-myth-400 via-myth-600 to-myth-900
                flex flex-col items-center justify-center gap-4
                ring-4 ring-myth-200/60 dark:ring-night-700"
              role="img"
              aria-label="Portada del libro La Odisea y Mareticles"
            >
              {/* Decorative top ornament */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-myth-200/0 via-myth-200/60 to-myth-200/0" />

              <span className="text-8xl drop-shadow-lg" aria-hidden="true">⚡</span>

              <div className="text-center px-6">
                <p className="text-white font-display font-bold text-2xl leading-tight drop-shadow">
                  La Odisea
                </p>
                <p className="text-myth-100 font-display font-semibold text-lg mt-1 drop-shadow">
                  y Mareticles
                </p>
              </div>

              <p className="text-myth-300 text-xs font-semibold tracking-widest uppercase drop-shadow">
                Miguel Turullols
              </p>

              {/* Decorative inner border */}
              <div
                className="absolute inset-3 rounded-xl border border-white/20 pointer-events-none"
                aria-hidden="true"
              />
              {/* Decorative bottom ornament */}
              <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-myth-200/0 via-myth-200/60 to-myth-200/0" />
            </div>
          </div>

          {/* Book details */}
          <div>
            {/* Category badge */}
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                bg-myth-100 dark:bg-myth-900/30 text-myth-700 dark:text-myth-300 mb-5"
            >
              🏛️ Mitología Griega
            </span>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-myth-700 dark:text-night-300 mb-2">
              La Odisea y Mareticles
            </h1>
            <p className="text-parchment-700 dark:text-night-400 text-sm font-medium mb-8">
              por Miguel Turullols
            </p>

            {/* Description */}
            <div className="space-y-4 text-parchment-800 dark:text-night-200 text-base leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Odiseo, rey de Ítaca,
                navega por los mares más peligrosos del mundo conocido acompañado de su mejor
                amiga Mareticles. Juntos enfrentarán criaturas imposibles, dioses caprichosos y
                tormentas legendarias en un viaje de regreso a casa que nadie olvidará.
              </p>
              <p>
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. La diosa Atenea
                vela por ellos desde el Olimpo, mientras Poseidón conspira para impedirles regresar
                a Ítaca. ¿Podrán Odiseo y Mareticles superar todas las pruebas que los dioses les
                tienen preparadas?
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Una adaptación
                llena de humor, emoción y mitología clásica para los jóvenes lectores de hoy.
                Perfecta para leer en familia y descubrir juntos los secretos de la Antigua Grecia.
              </p>
            </div>

            {/* Divider */}
            <div className="my-8 h-px bg-gradient-to-r from-transparent via-parchment-300 dark:via-night-700 to-transparent" aria-hidden="true" />

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                disabled
                aria-disabled="true"
                title="Próximamente disponible"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                  text-sm font-semibold
                  bg-parchment-200/60 dark:bg-night-700/60
                  text-parchment-700 dark:text-night-500
                  ring-1 ring-parchment-300 dark:ring-night-600
                  cursor-not-allowed opacity-60"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Descarga un capítulo de prueba
              </button>

              <button
                disabled
                aria-disabled="true"
                title="Próximamente disponible"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                  text-sm font-semibold
                  bg-parchment-200/60 dark:bg-night-700/60
                  text-parchment-700 dark:text-night-500
                  ring-1 ring-parchment-300 dark:ring-night-600
                  cursor-not-allowed opacity-60"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                Enlace a la tienda de Amazon
              </button>
            </div>

            <p className="mt-4 text-xs text-parchment-700 dark:text-night-500">
              Próximamente disponible
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
