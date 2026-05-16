import Link from "next/link";
import type { Metadata } from "next";
import { NEWS_ITEMS } from "@/lib/news-data";

export const metadata: Metadata = {
  title: "Noticias — Miguel Turullols",
  description:
    "Las últimas noticias del mundo de la mitología: cine, videojuegos, educación, cultura y mucho más.",
};

export default function NoticiasPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Back link */}
        <Link
          href="/#noticias"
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
          📰 Noticias
        </h1>
        <p className="text-lg text-parchment-700 dark:text-night-400 mb-14">
          Lo último del mundo de la mitología y las aventuras
        </p>

        {/* News grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_ITEMS.map((item) => (
            <Link
              key={item.slug}
              href={`/noticias/${item.slug}`}
              className="group flex flex-col rounded-2xl overflow-hidden
                bg-white dark:bg-night-800
                ring-1 ring-parchment-200/80 dark:ring-night-700/80
                shadow-md hover:shadow-xl
                transform hover:-translate-y-1
                transition-all duration-300"
            >
              {/* Mock image */}
              <div
                className={`relative h-44 flex items-center justify-center
                  bg-gradient-to-br ${item.imageGradient}
                  overflow-hidden`}
                aria-hidden="true"
              >
                <span className="text-6xl opacity-80 drop-shadow-lg">{item.imageEmoji}</span>
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-black/10" />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                {/* Meta */}
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${item.categoryColor}`}
                  >
                    {item.category}
                  </span>
                  <time
                    className="text-xs text-parchment-700 dark:text-night-400"
                    dateTime={item.date}
                  >
                    {item.dateLabel}
                  </time>
                </div>

                <h2
                  className="font-display text-base font-bold leading-snug mb-3
                    text-myth-700 dark:text-night-200
                    group-hover:text-myth-500 dark:group-hover:text-night-400
                    transition-colors"
                >
                  {item.title}
                </h2>

                <p className="text-sm leading-relaxed text-parchment-700 dark:text-night-300 flex-1 line-clamp-3">
                  {item.excerpt}
                </p>

                <span
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold
                    text-myth-500 dark:text-night-400
                    group-hover:text-myth-700 dark:group-hover:text-night-200
                    transition-colors"
                  aria-hidden="true"
                >
                  Leer más
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
