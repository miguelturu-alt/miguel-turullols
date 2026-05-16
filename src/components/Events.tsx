"use client";

import { useSectionInView } from "@/hooks/useSectionInView";

interface Event {
  id: string;
  title: string;
  type: "exposicion" | "ponencia" | "taller" | "feria";
  date: string;
  location: string;
  description: string;
  imageUrl?: string;
}

/**
 * Events data — update with actual events.
 */
const EVENTS: Event[] = [
  {
    id: "feria-libro-2024",
    title: "Feria del Libro Infantil",
    type: "feria",
    date: "Noviembre 2024",
    location: "Madrid",
    description:
      "Presentación del proyecto Mundo Mitos en la feria del libro infantil, donde los niños pudieron descubrir los personajes mitológicos a través de actividades interactivas.",
  },
  {
    id: "ponencia-colegio",
    title: "Los Mitos en el Aula",
    type: "ponencia",
    date: "Enero 2025",
    location: "Pamplona",
    description:
      "Charla sobre cómo integrar la mitología en la educación infantil, compartiendo estrategias para hacer accesibles estos relatos milenarios a los más pequeños.",
  },
  {
    id: "expo-mitologia",
    title: "Exposición: Héroes Pequeños, Mitos Grandes",
    type: "exposicion",
    date: "Marzo 2025",
    location: "Barcelona",
    description:
      "Exposición interactiva con ilustraciones originales de los libros y actividades lúdicas para familias basadas en los mitos griegos y nórdicos.",
  },
  {
    id: "taller-verano",
    title: "Taller de Verano: Crea tu Mito",
    type: "taller",
    date: "Julio 2025",
    location: "Valencia",
    description:
      "Taller creativo donde los niños inventaron sus propios mitos, crearon personajes mitológicos y los ilustraron. Una experiencia de imaginación sin límites.",
  },
];

const TYPE_LABELS: Record<Event["type"], { label: string; emoji: string; color: string }> = {
  exposicion: { label: "Exposición", emoji: "🎨", color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" },
  ponencia: { label: "Ponencia", emoji: "🎤", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
  taller: { label: "Taller", emoji: "✂️", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" },
  feria: { label: "Feria", emoji: "📖", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
};

export function Events() {
  const [ref, isInView] = useSectionInView({ threshold: 0.05 });

  return (
    <section
      id="eventos"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 sm:py-32 px-4
        bg-parchment-50 dark:bg-night-950 transition-colors duration-300"
      aria-labelledby="events-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          className={`text-center mb-16 ${
            isInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          <span className="text-4xl mb-4 block" aria-hidden="true">🗓️</span>
          <h2
            id="events-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
              text-myth-700 dark:text-night-300"
          >
            Eventos
          </h2>
          <p className="mt-4 text-lg text-parchment-700 dark:text-night-300 max-w-2xl mx-auto">
            Encuentros, charlas y actividades donde la mitología cobra vida
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5
              bg-gradient-to-b from-myth-300 via-myth-400 to-myth-300
              dark:from-night-500 dark:via-night-400 dark:to-night-500"
            aria-hidden="true"
          />

          {/* Event items */}
          <div className="space-y-12">
            {EVENTS.map((event, i) => {
              const typeInfo = TYPE_LABELS[event.type];
              const isLeft = i % 2 === 0;

              return (
                <article
                  key={event.id}
                  className={`relative flex flex-col md:flex-row items-start gap-6
                    ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}
                    ${isInView ? "animate-slide-up" : "opacity-0"}`}
                  style={{ animationDelay: `${i * 200}ms` }}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4
                      rounded-full border-4 border-myth-400 dark:border-night-400
                      bg-white dark:bg-night-900 z-10"
                    aria-hidden="true"
                  />

                  {/* Event card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)]
                      ${isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}
                      p-6 rounded-2xl
                      bg-white dark:bg-night-800
                      shadow-md hover:shadow-xl
                      ring-1 ring-parchment-200/60 dark:ring-night-700/60
                      transform hover:-translate-y-0.5
                      transition-all duration-300`}
                  >
                    {/* Type badge + date */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${typeInfo.color}`}
                      >
                        <span aria-hidden="true">{typeInfo.emoji}</span>
                        {typeInfo.label}
                      </span>
                      <time
                        className="text-xs font-medium text-parchment-700 dark:text-night-400"
                        dateTime={event.date}
                      >
                        {event.date}
                      </time>
                    </div>

                    <h3 className="font-display text-lg font-bold text-myth-700 dark:text-night-200 mb-2">
                      {event.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-parchment-700 dark:text-night-300 mb-3">
                      {event.description}
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-1.5 text-xs text-parchment-700 dark:text-night-400">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{event.location}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
