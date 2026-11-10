"use client";

import Link from "next/link";
import { RichText } from "@/components/RichText";
import { safeSrc } from "@/lib/content/image";
import type { BlockMap, Character, Curiosity } from "@/lib/content/types";

/* ═══════════════════════════════════════════════════════════════════════════════
   Contenido que recibe el mapa (todo viene de la base de datos).
   ═══════════════════════════════════════════════════════════════════════════════ */

export interface MapContent {
  map: BlockMap["home.map"];
  theme: BlockMap["site.theme"];
  author: BlockMap["home.author"];
  books: BlockMap["home.books"];
  characters: BlockMap["home.characters"];
  featuredCharacters: Pick<Character, "id" | "name" | "role" | "emoji" | "traits">[];
  news: BlockMap["home.news"];
  curiosities: BlockMap["home.curiosities"];
  curiosityItems: Pick<Curiosity, "id" | "theme" | "emoji" | "title" | "fact">[];
  contact: BlockMap["home.contact"];
  /** Texto del botón «descargar capítulo gratis» (viene del bloque de la portada). */
  chapterCta: string;
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SECTION CONTENT CARDS
   ═══════════════════════════════════════════════════════════════════════════════ */

export function SectionContent({
  index,
  isDark,
  content,
}: {
  index: number;
  isDark: boolean;
  content: MapContent;
}) {
  switch (index) {
    case 0: return <AuthorCard isDark={isDark} content={content.author} />;
    case 1: return <BooksCard isDark={isDark} content={content.books} chapterUrl={content.contact.pdfUrl} chapterCta={content.chapterCta} />;
    case 2: return <CharactersCard isDark={isDark} content={content.characters} featured={content.featuredCharacters} />;
    case 3: return <NewsCard isDark={isDark} content={content.news} />;
    case 4: return <CuriositiesCard isDark={isDark} content={content.curiosities} items={content.curiosityItems} />;
    case 5: return <ContactCard isDark={isDark} content={content.contact} />;
    default: return null;
  }
}

const arrowRight = (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);


/** Botones de las tarjetas: una sola forma (12px) y una sola jerarquía en todo el mapa. */
const ctaBase =
  "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-base font-semibold " +
  "transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";
const ctaPrimary = (isDark: boolean) =>
  `${ctaBase} shadow-lg hover:shadow-xl text-white ${
    isDark ? "bg-night-600 hover:bg-night-700" : "bg-myth-500 hover:bg-myth-600"
  }`;
const ctaSecondary = (isDark: boolean) =>
  `${ctaBase} border-2 ${
    isDark
      ? "border-night-300 text-night-100 hover:bg-night-800"
      : "border-myth-500 text-myth-700 hover:bg-myth-50"
  }`;

const downloadIcon = (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

/* ── Author ── */
function AuthorCard({ isDark, content }: { isDark: boolean; content: BlockMap["home.author"] }) {
  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-5 text-center">
      <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
        {content.title}
      </h2>

      {/* Decorative divider */}
      <div className="flex items-center gap-3" aria-hidden="true">
        <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${isDark ? "via-night-500" : "via-myth-300"} to-transparent`} />
        <span className="text-xl">{content.emoji}</span>
        <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${isDark ? "via-night-500" : "via-myth-300"} to-transparent`} />
      </div>

      <RichText
        html={content.body}
        className={`text-base lg:text-lg leading-relaxed ${isDark ? "text-night-200" : "text-parchment-800"}`}
      />

      <Link
        href="/autor"
        className={ctaPrimary(isDark)}
      >
        {content.cta}
        {arrowRight}
      </Link>
    </div>
  );
}

/* ── Books ── */
function BooksCard({
  isDark,
  content,
  chapterUrl,
  chapterCta,
}: {
  isDark: boolean;
  content: BlockMap["home.books"];
  chapterUrl: string;
  chapterCta: string;
}) {
  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-5">
      <div>
        <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
          {content.title}
        </h2>
      </div>
      <RichText
        html={content.body}
        className={`text-base lg:text-lg leading-relaxed ${isDark ? "text-night-200" : "text-parchment-800"}`}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/libros" className={ctaPrimary(isDark)}>
          {content.cta}
          {arrowRight}
        </Link>
        {chapterUrl && chapterCta && (
          <a href={safeSrc(chapterUrl)} download className={ctaSecondary(isDark)}>
            {downloadIcon}
            {chapterCta}
          </a>
        )}
      </div>
    </div>
  );
}

/* ── Characters ── */
function CharactersCard({
  isDark,
  content,
  featured,
}: {
  isDark: boolean;
  content: BlockMap["home.characters"];
  featured: MapContent["featuredCharacters"];
}) {
  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-4">
      <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
        {content.title}
      </h2>
      <p className={`text-base lg:text-lg ${isDark ? "text-night-200" : "text-parchment-800"}`}>
        {content.subtitle}
      </p>
      {featured.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {featured.map((c) => (
            <div key={c.id}
              className={`p-3 rounded-xl text-center transition-colors
                ${isDark ? "bg-night-800/60 hover:bg-night-800" : "bg-parchment-50/80 hover:bg-parchment-100"}`}>
              <span className="text-2xl block">{c.emoji}</span>
              <p className={`text-sm font-bold mt-1 ${isDark ? "text-night-200" : "text-myth-700"}`}>{c.name}</p>
              <p className={`text-xs ${isDark ? "text-night-300" : "text-parchment-800"}`}>{c.role}</p>
              <div className="flex flex-wrap justify-center gap-1 mt-1.5">
                {c.traits.map((t) => (
                  <span key={t} className={`text-xs px-2 py-0.5 rounded-full
                    ${isDark ? "bg-night-700 text-night-200" : "bg-parchment-200 text-parchment-800"}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <Link href="/personajes" className={ctaPrimary(isDark)}>
        {content.cta}
        {arrowRight}
      </Link>
    </div>
  );
}

/* ── News ── */
function NewsCard({ isDark, content }: { isDark: boolean; content: BlockMap["home.news"] }) {
  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-4">
      <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
        {content.title}
      </h2>
      <RichText
        html={content.body}
        className={`text-base lg:text-lg leading-relaxed ${isDark ? "text-night-300" : "text-parchment-800"}`}
      />
      <Link href="/noticias" className={ctaPrimary(isDark)}>
        {content.cta}
        {arrowRight}
      </Link>
    </div>
  );
}

/* ── Curiosities card ── */
function CuriositiesCard({
  isDark,
  content,
  items,
}: {
  isDark: boolean;
  content: BlockMap["home.curiosities"];
  items: MapContent["curiosityItems"];
}) {
  // Daily rotation: use day-of-year so the curiosity changes each day
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86_400_000
  );
  const pool = items.filter((c) => c.theme === (isDark ? "norse" : "greek"));
  const item = pool.length > 0 ? pool[dayOfYear % pool.length] : null;

  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-5">
      <div>
        <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
          {content.title}
        </h2>
        <p className={`mt-2 text-base lg:text-lg leading-relaxed ${isDark ? "text-night-200" : "text-parchment-800"}`}>
          {isDark ? content.norseSubtitle : content.greekSubtitle}
        </p>
      </div>

      {/* Curiosity of the day */}
      {item && (
        <div className={`p-5 rounded-2xl ${isDark
          ? "bg-night-800/70 ring-1 ring-night-600/40"
          : "bg-parchment-50/90 ring-1 ring-myth-200/60"}`}>
          <div className="flex items-start gap-4">
            <span className="text-4xl flex-shrink-0 mt-0.5">{item.emoji}</span>
            <div className="space-y-2">
              <h3 className={`text-lg font-bold ${isDark ? "text-night-200" : "text-myth-700"}`}>
                {item.title}
              </h3>
              <p className={`text-base lg:text-lg leading-relaxed ${isDark ? "text-night-200" : "text-parchment-800"}`}>
                {item.fact}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className={`flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg
        ${isDark ? "bg-night-700/40 text-night-200" : "bg-parchment-100 text-parchment-800"}`}>
        <span aria-hidden="true">📅</span>
        <span>{isDark ? content.norseLabel : content.greekLabel}</span>
      </div>
    </div>
  );
}

/* ── Contact ── */
function ContactCard({ isDark, content }: { isDark: boolean; content: BlockMap["home.contact"] }) {
  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-5">
      <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
        {content.title}
      </h2>

      {content.pdfUrl && (
        <div id="descargas" className={`p-5 rounded-2xl ${isDark ? "bg-night-700/60" : "bg-myth-50"}`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">📖</span>
            <div>
              <p className={`text-lg font-bold ${isDark ? "text-night-100" : "text-myth-700"}`}>{content.downloadTitle}</p>
              <p className={`text-base mt-0.5 ${isDark ? "text-night-200" : "text-parchment-800"}`}>{content.downloadSubtitle}</p>
            </div>
          </div>
          <a href={safeSrc(content.pdfUrl)} download className={`mt-4 ${ctaPrimary(isDark)}`}>
            {downloadIcon}
            {content.downloadButton}
          </a>
        </div>
      )}

      {content.formNotice && (
        <p
          role="note"
          className={`p-4 rounded-xl text-base leading-relaxed
            ${isDark ? "bg-night-800/70 text-night-100" : "bg-parchment-100 text-parchment-900"}`}
        >
          {content.formNotice}{" "}
          <Link
            href="/noticias"
            className={`font-semibold underline underline-offset-4 ${isDark ? "text-night-200" : "text-myth-700"}`}
          >
            Ver noticias
          </Link>
        </p>
      )}
    </div>
  );
}
