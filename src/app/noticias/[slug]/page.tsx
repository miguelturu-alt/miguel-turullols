import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NEWS_ITEMS, getNewsItem } from "@/lib/news-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) return {};
  return {
    title: `${item.title} — Miguel Turullols`,
    description: item.excerpt,
  };
}

export default async function NoticiaDetallePage({ params }: Props) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) notFound();

  return (
    <main
      id="main-content"
      className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/noticias"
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
          Volver a Noticias
        </Link>

        {/* Hero image */}
        <div
          className={`relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-10
            bg-gradient-to-br ${item.imageGradient}
            flex items-center justify-center shadow-xl`}
          role="img"
          aria-label={`Imagen ilustrativa para "${item.title}"`}
        >
          <span className="text-9xl opacity-70 drop-shadow-2xl" aria-hidden="true">
            {item.imageEmoji}
          </span>
          <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className={`px-3 py-0.5 rounded-full text-xs font-semibold ${item.categoryColor}`}
          >
            {item.category}
          </span>
          <time
            className="text-sm text-parchment-700 dark:text-night-400"
            dateTime={item.date}
          >
            {item.dateLabel}
          </time>
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-myth-700 dark:text-night-300 mb-8 leading-tight">
          {item.title}
        </h1>

        {/* Divider */}
        <div
          className="h-px mb-8 bg-gradient-to-r from-transparent via-parchment-300 dark:via-night-700 to-transparent"
          aria-hidden="true"
        />

        {/* Body */}
        <div className="space-y-5 text-parchment-800 dark:text-night-200 text-base sm:text-lg leading-relaxed">
          {item.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Footer nav */}
        <div className="mt-14 pt-8 border-t border-parchment-200 dark:border-night-700">
          <Link
            href="/noticias"
            className="inline-flex items-center gap-2 text-sm font-medium
              text-myth-600 dark:text-night-400
              hover:text-myth-800 dark:hover:text-night-200
              transition-colors"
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
            Ver todas las noticias
          </Link>
        </div>
      </div>
    </main>
  );
}
