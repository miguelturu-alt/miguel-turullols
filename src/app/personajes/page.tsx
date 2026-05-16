import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personajes — Miguel Turullols",
  description:
    "Conoce a los protagonistas del gran viaje de regreso a Ítaca: Odiseo, Mareticles, Atenea, Polifemo, Circe y Poseidón.",
};

const CHARACTERS = [
  {
    name: "Odiseo",
    role: "Rey de Ítaca",
    emoji: "⚔️",
    traits: ["Prudente", "Astuto"],
    description:
      "El héroe por excelencia de la mitología griega. Rey de Ítaca y uno de los guerreros más inteligentes de la guerra de Troya, Odiseo es conocido por su ingenio sin igual y su capacidad de salir airoso de las situaciones más imposibles. Su largo viaje de regreso a casa se convirtió en la aventura más épica del mundo antiguo.",
  },
  {
    name: "Mareticles",
    role: "Mejor amiga de Odiseo",
    emoji: "✨",
    traits: ["Valiente", "Graciosa"],
    description:
      "Compañera inseparable de Odiseo y corazón de la historia. Mareticles aporta humor, valentía y una perspectiva fresca a las aventuras más peligrosas. Su amistad con el Rey de Ítaca demuestra que los mejores héroes no viajan solos.",
  },
  {
    name: "Atenea",
    role: "Diosa de la Sabiduría",
    emoji: "🦉",
    traits: ["Sabia", "Protectora"],
    description:
      "Hija predilecta de Zeus y diosa de la sabiduría, las artes y la estrategia de guerra. Atenea es la protectora de Odiseo y lo guía a lo largo de su travesía. Su lechuza sagrada y su escudo resplandeciente son sus símbolos más reconocibles.",
  },
  {
    name: "Polifemo",
    role: "El Cíclope",
    emoji: "👁️",
    traits: ["Enorme", "Feroz"],
    description:
      "Hijo de Poseidón y el más temido de los cíclopes. Polifemo habita en una cueva de la isla de los cíclopes y es pastor de enormes rebaños. Su único ojo y su fuerza descomunal lo convierten en uno de los obstáculos más peligrosos del viaje de Odiseo.",
  },
  {
    name: "Circe",
    role: "La Hechicera",
    emoji: "🧙‍♀️",
    traits: ["Misteriosa", "Poderosa"],
    description:
      "Diosa hechicera que habita en la isla de Eea. Circe es famosa por transformar a los viajeros en animales con sus pociones mágicas. Sin embargo, su relación con Odiseo toma un giro inesperado que cambiará el rumbo de la aventura.",
  },
  {
    name: "Poseidón",
    role: "Dios del Mar",
    emoji: "🔱",
    traits: ["Iracundo", "Implacable"],
    description:
      "Hermano de Zeus y señor de todos los mares y océanos. Poseidón es el gran antagonista del viaje de Odiseo: furioso por lo que el héroe le hizo a su hijo Polifemo, desata tormentas y obstáculos durante diez años para impedir su regreso a Ítaca.",
  },
];

export default function PersonajesPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-28 pb-32 px-4
        transition-colors duration-300"
    >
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
          🎭 Personajes
        </h1>
        <p className="text-parchment-700 dark:text-night-300 text-lg mb-14">
          Los protagonistas del gran viaje de regreso a Ítaca
        </p>

        {/* Characters grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHARACTERS.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl border border-parchment-200 dark:border-night-700
                bg-white dark:bg-night-900
                shadow-sm hover:shadow-md transition-shadow duration-200
                p-6 flex flex-col gap-4"
            >
              {/* Emoji & name */}
              <div className="flex items-center gap-4">
                <span
                  className="text-4xl w-14 h-14 flex items-center justify-center
                    rounded-xl bg-parchment-100 dark:bg-night-800"
                  aria-hidden="true"
                >
                  {c.emoji}
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-myth-700 dark:text-night-200">
                    {c.name}
                  </h2>
                  <p className="text-sm text-parchment-700 dark:text-night-400">{c.role}</p>
                </div>
              </div>

              {/* Traits */}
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

              {/* Description */}
              <p className="text-sm leading-relaxed text-parchment-700 dark:text-night-300 flex-1">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
