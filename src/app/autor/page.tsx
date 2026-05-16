import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre el Autor — Miguel Turullols",
  description:
    "Conoce a Miguel Turullols, periodista, padre y narrador que acerca las grandes leyendas del mundo a los más pequeños.",
};

export default function AutorPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto">
        {/* Back link */}
        <Link
          href="/#sobre-el-autor"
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

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Author photo */}
          <div className="flex justify-center md:sticky md:top-28">
            <div
              className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden
                shadow-2xl ring-4 ring-parchment-200 dark:ring-night-700
                transform rotate-2 hover:rotate-0 transition-transform duration-500"
            >
              <Image
                src="/images/Sobre%20el%20autor.png"
                alt="Miguel Turullols sonriendo con el Foro Romano y el Coliseo al fondo"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 288px, 384px"
                priority
              />
            </div>
          </div>

          {/* Bio text */}
          <div>
            <h1
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
                text-myth-700 dark:text-night-300 mb-8"
            >
              Sobre el autor
            </h1>

            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-parchment-800 dark:text-night-200">
              <p>
                ¡Hola! ¡Uy, qué vergüenza! Vienes a mi casa y yo con las ruinas romanas así de
                desorganizadas…
              </p>
              <p>
                Bueno, no pasa nada. Hay confianza, ¿no? Y si no, la desarrollamos ahora mismo.
                Te cuento, soy <strong>Miguel Turullols</strong>. Soy un ser milenario porque
                nací en el milenio pasado (1988). Quizá por eso me ha gustado la historia desde
                siempre.
              </p>
              <p>
                Sin embargo, soy periodista. ¿Por qué? Pues no lo sé ni yo. También me gustaba
                escribir e inventar así que… supongo que la decisión se tomó sola…
              </p>
              <p>
                En todo caso, siempre me ha acompañado la pasión por la historia. Siempre. Y allá
                dónde haya ido, ¿eh? Me acompañó a Madrid, a Irlanda, a Nueva York, a Croacia…
              </p>
              <p>
                Al final, de vuelta a Pamplona, me cogió de las manos, me miró a los ojos y me
                dijo: ¿quieres hacerme el favor de ponerte a escribir novelas infantiles
                históricas? Y claro, quién soy yo para decirle que no a la Historia. Historia con
                mayúsculas y con bastante mal genio por lo que parece…
              </p>
              <p>
                Podría ser que esta última parte no sea del todo cierta. Ya te he dicho que tengo
                mucha imaginación y que me gusta inventar…
              </p>
              <p>
                Lo cierto es que soy padre de tres y, a la mayor, con sólo cuatro añitos, le
                contaba por las noches algunos episodios de la mitología clásica. ¡Y le
                encantaban! ¡Y a mí me encantaba que le encantaran!
              </p>
              <p>
                Y para regocijo de este frikis maximus de la historia, me pedía más historias
                como la del <em>"Caballo de madera"</em>.
              </p>
            </div>

            {/* Decorative divider */}
            <div className="mt-10 flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-gradient-to-r from-myth-300/0 via-myth-300 to-myth-300/0 dark:via-night-500" />
              <span className="text-2xl">🏛️</span>
              <div className="h-px flex-1 bg-gradient-to-r from-myth-300/0 via-myth-300 to-myth-300/0 dark:via-night-500" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
