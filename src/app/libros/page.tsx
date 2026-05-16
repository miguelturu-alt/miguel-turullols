import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Libros — Miguel Turullols",
  description:
    "Descubre las aventuras mitológicas de Miguel Turullols. La Odisea y Mareticles, una adaptación infantil del clásico griego para jóvenes lectores.",
};

export default function LibrosPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-28 pb-32 px-4
        transition-colors duration-300"
    >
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
          📚 Libros
        </h1>

        {/* Introductory text */}
        <div className="space-y-5 text-parchment-800 dark:text-night-200 text-base sm:text-lg leading-relaxed">
          <p className="font-display text-2xl font-bold text-myth-700 dark:text-night-300">
            ¡Bienvenido/a!
          </p>

          <p>
            Te voy a contar un secreto. ¿Me lo guardas? Bien, aquí va:
          </p>

          <p>
            En lo más recóndito del disco duro de mi ordenador, bien escondido al fondo al fondo,
            detrás de un montón de cachivaches, archivos olvidados y probablemente cookies
            improcedentes… allí donde todavía nadie puede leerlo, hay escritas varias novelas
            aguardando a ver la luz. Todas de aventuras mitológicas porque como ya sabrás si has
            leído mi biografía, hago honor en todo su significado al término{" "}
            <em>friki de la historia</em>.
          </p>

          <p>
            De momento, me he armado de ilusión y de valor para compartir una que tiene un
            significado especial para mí:{" "}
            <strong>La Odisea. El gran viaje de Odiseo… y Mareticles.</strong>
          </p>

          <p>
            Como ya te habrás dado cuenta, esta novela es una adaptación infantil de{" "}
            <em>La Odisea</em>, el clásico griego por antonomasia. ¡Eh, eh! ¡Espera! No te asustes
            todavía, no te vayas. Quédate conmigo un poco más. Que te voy a contar otro secreto.
          </p>

          <p className="font-display text-xl font-semibold text-myth-600 dark:text-night-300">
            ¡La Odisea… es divertidísima!
          </p>

          <p>
            Vale, quizá no le ayude ser un poema de casi 3.000 años… Pero las aventuras son súper
            emocionantes, los personajes fascinantes, Odiseo increíble… Y con el cariño añadido de
            un escritor que lo adapte al público infantil… ¡Le encantará a toda la familia!
          </p>

          <p>
            Además, esta Odisea es especial. Aquí Odiseo no está sólo. Porque la historia no fue
            bien narrada desde el principio. Hay un hecho de vital importancia que quedó olvidado
            para siempre y que yo he rescatado…
          </p>

          <p>
            Porque consultando a las fuentes clásicas de mi imaginación, resulta que a Odiseo le
            acompañó durante todo el viaje de regreso a casa una tal{" "}
            <strong>Mareticles</strong>, la mejor amiga de la infancia de Odiseo.
          </p>

          <p>
            Una amiga que, pocos conocen (pero este libro revela), acompañó al rey de Ítaca durante
            su larga travesía de regreso a casa. Los dos amigos forman un gran equipo capaz de
            superar todas las adversidades.
          </p>

          <ul className="space-y-4 list-none pl-0 my-6">
            <li className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0 mt-0.5" aria-hidden="true">🛡️</span>
              <span>
                <strong>Odiseo</strong> es prudente, bondadoso, inteligente y le apasiona aprender.
                Tanto es así que cuenta con la protección de la diosa{" "}
                <strong>Atenea</strong>, diosa de la Sabiduría, otra protagonista de esta aventura.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0 mt-0.5" aria-hidden="true">✨</span>
              <span>
                <strong>Mareticles</strong> también es inteligente, además de valiente, graciosa y,
                a veces, un poco impulsiva.
              </span>
            </li>
          </ul>

          <p>
            Ambos forman el tándem ideal para derrotar al cíclope Polifemo, obtener la ayuda de la
            hechicera Circe, ir al mismísimo Hades a consultar al adivino Tiresias, escapar de los
            invencibles monstruos Escila y Caribdis, escuchar el hipnótico canto de las sirenas y,
            por supuesto, recuperar el trono de Ítaca y el amor de Penélope.
          </p>

          <p className="font-semibold text-myth-600 dark:text-night-300">
            ¿Estás listo para embarcarte en esta gran aventura junto a Odiseo y Mareticles? ¡Es muy
            fácil! Clica aquí para comprarlo desde Amazon, ¡y disfruta de un viaje inolvidable
            rumbo a Ítaca!
          </p>
        </div>

        {/* Divider */}
        <div className="mt-16 flex items-center gap-4" aria-hidden="true">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-parchment-300 dark:via-night-700 to-transparent" />
          <span className="text-2xl">🏛️</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-parchment-300 dark:via-night-700 to-transparent" />
        </div>

        {/* Mythology category buttons */}
        <div className="mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-myth-700 dark:text-night-300 text-center mb-10">
            Elige tu mitología
          </h2>

          <div className="grid sm:grid-cols-3 gap-6">
            {/* Greek mythology — available */}
            <Link
              href="/libros/mitologia-griega"
              className="group flex flex-col items-center gap-4 p-8 rounded-2xl
                bg-white dark:bg-night-800
                ring-2 ring-myth-300 dark:ring-myth-700
                shadow-lg hover:shadow-2xl
                hover:ring-myth-500 dark:hover:ring-myth-500
                transform hover:-translate-y-1
                transition-all duration-300"
            >
              <span className="text-5xl" aria-hidden="true">🏛️</span>
              <span className="font-display text-lg font-bold text-myth-700 dark:text-night-200 text-center">
                Mitología Griega
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full font-semibold
                  bg-forest-100 dark:bg-forest-900/40
                  text-forest-700 dark:text-forest-300"
              >
                Disponible
              </span>
            </Link>

            {/* Nordic mythology — coming soon */}
            <button
              disabled
              aria-disabled="true"
              className="flex flex-col items-center gap-4 p-8 rounded-2xl
                bg-parchment-100/60 dark:bg-night-800/50
                ring-1 ring-parchment-200 dark:ring-night-700
                opacity-55 cursor-not-allowed
                transition-all duration-300"
            >
              <span className="text-5xl" aria-hidden="true">⚡</span>
              <span className="font-display text-lg font-bold text-parchment-700 dark:text-night-400 text-center">
                Mitología Nórdica
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full font-semibold
                  bg-parchment-200 dark:bg-night-700
                  text-parchment-700 dark:text-night-400"
              >
                Próximamente
              </span>
            </button>

            {/* Egyptian mythology — coming soon */}
            <button
              disabled
              aria-disabled="true"
              className="flex flex-col items-center gap-4 p-8 rounded-2xl
                bg-parchment-100/60 dark:bg-night-800/50
                ring-1 ring-parchment-200 dark:ring-night-700
                opacity-55 cursor-not-allowed
                transition-all duration-300"
            >
              <span className="text-5xl" aria-hidden="true">𓂀</span>
              <span className="font-display text-lg font-bold text-parchment-700 dark:text-night-400 text-center">
                Mitología Egipcia
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full font-semibold
                  bg-parchment-200 dark:bg-night-700
                  text-parchment-700 dark:text-night-400"
              >
                Próximamente
              </span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
