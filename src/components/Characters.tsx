"use client";

import { useSectionInView } from "@/hooks/useSectionInView";

interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  traits: string[];
  emoji: string;
  accentClass: string;
}

const CHARACTERS: Character[] = [
  {
    id: "odiseo",
    name: "Odiseo",
    role: "Rey de Ítaca",
    description:
      "El héroe por excelencia. Prudente, bondadoso e increíblemente inteligente. Su astucia le saca de los peores apuros y cuenta con la protección de la diosa Atenea.",
    traits: ["Prudente", "Bondadoso", "Inteligente", "Astuto"],
    emoji: "⚔️",
    accentClass: "from-myth-200 to-myth-300 dark:from-night-700 dark:to-night-600",
  },
  {
    id: "mareticles",
    name: "Mareticles",
    role: "La mejor amiga de Odiseo",
    description:
      "Mejor amiga de Odiseo desde la infancia, su historia quedó olvidada para siempre... hasta ahora. Inteligente como su compañero, valiente, graciosa y, a veces, un poco impulsiva.",
    traits: ["Inteligente", "Valiente", "Graciosa", "Impulsiva"],
    emoji: "✨",
    accentClass: "from-purple-200 to-purple-300 dark:from-purple-900 dark:to-purple-800",
  },
  {
    id: "atenea",
    name: "Atenea",
    role: "Diosa de la Sabiduría",
    description:
      "La gran protectora de Odiseo. Diosa de la sabiduría, las artes y la estrategia de guerra. Su ayuda divina es indispensable en los momentos más difíciles del viaje.",
    traits: ["Sabia", "Estratega", "Protectora", "Poderosa"],
    emoji: "🦉",
    accentClass: "from-amber-200 to-amber-300 dark:from-amber-900 dark:to-amber-800",
  },
  {
    id: "polifemo",
    name: "Polifemo",
    role: "El Cíclope",
    description:
      "Hijo de Poseidón y el primer gran obstáculo del viaje. Un gigante con un solo ojo, fuerza descomunal y muy, muy mal genio. Sólo la astucia de Odiseo y Mareticles puede vencerle.",
    traits: ["Enorme", "Feroz", "Hijo de Poseidón", "Un solo ojo"],
    emoji: "👁️",
    accentClass: "from-red-200 to-red-300 dark:from-red-900 dark:to-red-800",
  },
  {
    id: "circe",
    name: "Circe",
    role: "La Hechicera",
    description:
      "Una hechicera capaz de transformar a los hombres en animales con un solo hechizo. Misteriosa y poderosa, su encuentro con Odiseo y Mareticles es uno de los momentos más impredecibles del viaje.",
    traits: ["Hechicera", "Misteriosa", "Poderosa", "Transformadora"],
    emoji: "🧙‍♀️",
    accentClass: "from-green-200 to-green-300 dark:from-green-900 dark:to-green-800",
  },
  {
    id: "poseidon",
    name: "Poseidón",
    role: "Dios del Mar",
    description:
      "El temido dios de los mares y los terremotos. Enfadado con Odiseo por lo que le hizo a su hijo Polifemo, Poseidón hará todo lo posible por impedirle llegar a casa.",
    traits: ["Iracundo", "Poderoso", "Dominador del mar", "Implacable"],
    emoji: "🔱",
    accentClass: "from-blue-200 to-blue-300 dark:from-blue-900 dark:to-blue-800",
  },
];

export function Characters() {
  const [ref, isInView] = useSectionInView({ threshold: 0.05 });

  return (
    <section
      id="personajes"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 sm:py-32 px-4
        bg-parchment-50 dark:bg-night-950 transition-colors duration-300"
      aria-labelledby="characters-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 ${isInView ? "animate-slide-up" : "opacity-0"}`}
        >
          <span className="text-4xl mb-4 block" aria-hidden="true">🎭</span>
          <h2
            id="characters-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
              text-myth-700 dark:text-night-300"
          >
            Personajes
          </h2>
          <p className="mt-4 text-lg text-parchment-700 dark:text-night-300 max-w-2xl mx-auto">
            Los protagonistas del gran viaje de regreso a Ítaca
          </p>
        </div>

        {/* Characters grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHARACTERS.map((char, i) => (
            <article
              key={char.id}
              className={`relative rounded-2xl overflow-hidden
                bg-white dark:bg-night-800
                shadow-md hover:shadow-xl
                ring-1 ring-parchment-200/60 dark:ring-night-700/60
                transform hover:-translate-y-1
                transition-all duration-300
                ${isInView ? "animate-slide-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Colour header */}
              <div
                className={`h-24 bg-gradient-to-br ${char.accentClass} 
                  flex items-center justify-center transition-colors duration-300`}
                aria-hidden="true"
              >
                <span className="text-5xl">{char.emoji}</span>
              </div>

              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-myth-700 dark:text-night-200">
                  {char.name}
                </h3>
                <p className="text-xs font-semibold text-myth-500 dark:text-night-400 mb-3 uppercase tracking-wider">
                  {char.role}
                </p>
                <p className="text-sm leading-relaxed text-parchment-700 dark:text-night-300 mb-4">
                  {char.description}
                </p>
                {/* Trait pills */}
                <div className="flex flex-wrap gap-1.5" aria-label={`Rasgos de ${char.name}`}>
                  {char.traits.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium
                        bg-parchment-100 dark:bg-night-700
                        text-parchment-700 dark:text-night-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
