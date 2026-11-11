import Image from "next/image";
import Link from "next/link";
import { EditButton } from "@/components/admin/EditButton";
import type { Metadata } from "next";
import { canOptimize, safeSrc } from "@/lib/content/image";
import { newsColor } from "@/lib/content/palette";
import { formatDateEs, getBlock, getNews } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Noticias — Miguel Turullols",
  description:
    "Las últimas noticias del mundo de la mitología: cine, videojuegos, educación, cultura y mucho más.",
};

export default async function NoticiasPage() {
  const [content, items] = await Promise.all([getBlock("page.news"), getNews()]);

  return (
    <div
      className="relative min-h-screen bg-parchment-50 dark:bg-night-950 pt-6 md:pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <EditButton
        title="Noticias"
        sections={[{ label: "Texto", kind: "block", key: "page.news" }, { label: "Noticias", kind: "collection", name: "news" }]}
        className="absolute top-4 md:top-24 right-4"
      />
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
          {content.title}
        </h1>
        <p className="text-lg text-parchment-700 dark:text-night-400 mb-14">{content.subtitle}</p>

        {/* News grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => {
            const color = newsColor(item.color);
            return (
              <Link
                key={item.id}
                href={`/noticias/${item.slug}`}
                className="group flex flex-col rounded-2xl overflow-hidden
                  bg-white dark:bg-night-800
                  ring-1 ring-parchment-200/80 dark:ring-night-700/80
                  shadow-md hover:shadow-xl
                  transform hover:-translate-y-1
                  transition-all duration-300"
              >
                {/* Image (or emoji on a gradient) */}
                <div
                  className={`relative h-44 flex items-center justify-center
                    bg-gradient-to-br ${color.gradient}
                    overflow-hidden`}
                  aria-hidden="true"
                >
                  {item.imageUrl ? (
                    <Image
                      src={safeSrc(item.imageUrl)}
                      unoptimized={!canOptimize(item.imageUrl)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <span className="text-6xl opacity-80 drop-shadow-lg">{item.emoji}</span>
                      <div className="absolute inset-0 bg-black/10" />
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5">
                  {/* Meta */}
                  <div className="flex items-center gap-2 mb-3">
                    {item.category && (
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${color.badge}`}>
                        {item.category}
                      </span>
                    )}
                    <time className="text-xs text-parchment-700 dark:text-night-400" dateTime={item.date}>
                      {formatDateEs(item.date)}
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
            );
          })}
        </div>
      </div>
    </div>
  );
}
