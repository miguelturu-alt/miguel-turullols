import Image from "next/image";
import Link from "next/link";
import { EditButton } from "@/components/admin/EditButton";
import type { Metadata } from "next";
import { RichText } from "@/components/RichText";
import { canOptimize, safeSrc } from "@/lib/content/image";
import { getBlock } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Sobre el Autor — Miguel Turullols",
  description:
    "Conoce a Miguel Turullols, periodista, padre y narrador que acerca las grandes leyendas del mundo a los más pequeños.",
};

export default async function AutorPage() {
  const content = await getBlock("page.author");

  return (
    <div
      className="relative min-h-screen bg-parchment-50 dark:bg-night-950 pt-6 md:pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <EditButton
        title="Sobre el autor"
        sections={[{ label: "Texto", kind: "block", key: "page.author" }]}
        className="absolute top-4 md:top-24 right-4"
      />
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
          {content.photo && (
            <div className="flex justify-center md:sticky md:top-28">
              <div
                className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden
                  shadow-2xl ring-4 ring-parchment-200 dark:ring-night-700
                  transform rotate-2 hover:rotate-0 transition-transform duration-500"
              >
                <Image
                  src={safeSrc(content.photo)}
                  unoptimized={!canOptimize(content.photo)}
                  alt={content.photoAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 288px, 384px"
                  priority
                />
              </div>
            </div>
          )}

          {/* Bio text */}
          <div className={content.photo ? "" : "md:col-span-2"}>
            <h1
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
                text-myth-700 dark:text-night-300 mb-8"
            >
              {content.title}
            </h1>

            <RichText
              html={content.body}
              className="text-base sm:text-lg leading-relaxed text-parchment-800 dark:text-night-200"
            />

            {/* Decorative divider */}
            <div className="mt-10 flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-gradient-to-r from-myth-300/0 via-myth-300 to-myth-300/0 dark:via-night-500" />
              <span className="text-2xl">🏛️</span>
              <div className="h-px flex-1 bg-gradient-to-r from-myth-300/0 via-myth-300 to-myth-300/0 dark:via-night-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
