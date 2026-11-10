"use client";

import { useState, type FormEvent } from "react";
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
    case 1: return <BooksCard isDark={isDark} content={content.books} />;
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
        className={`text-sm xl:text-base leading-relaxed ${isDark ? "text-night-200" : "text-parchment-800"}`}
      />

      <Link
        href="/autor"
        className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold
          shadow-md hover:shadow-lg transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-offset-2
          ${isDark
            ? "bg-night-700 hover:bg-night-600 text-night-100 focus:ring-night-500"
            : "bg-myth-600 hover:bg-myth-700 text-white focus:ring-myth-500"
          }`}
      >
        {content.cta}
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}

/* ── Books ── */
function BooksCard({ isDark, content }: { isDark: boolean; content: BlockMap["home.books"] }) {
  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-5">
      <div>
        <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
          {content.title}
        </h2>
      </div>
      <RichText
        html={content.body}
        className={`text-sm xl:text-base leading-relaxed ${isDark ? "text-night-200" : "text-parchment-800"}`}
      />
      <Link
        href="/libros"
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
          shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200
          ${ isDark
            ? "bg-night-500 hover:bg-night-600 text-white"
            : "bg-myth-500 hover:bg-myth-600 text-white"}`}
      >
        {content.cta}
        {arrowRight}
      </Link>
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
      <p className={`text-sm xl:text-base ${isDark ? "text-night-300" : "text-parchment-700"}`}>
        {content.subtitle}
      </p>
      {featured.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {featured.map((c) => (
            <div key={c.id}
              className={`p-3 rounded-xl text-center transition-colors
                ${isDark ? "bg-night-800/60 hover:bg-night-800" : "bg-parchment-50/80 hover:bg-parchment-100"}`}>
              <span className="text-2xl block">{c.emoji}</span>
              <p className={`text-xs font-bold mt-1 ${isDark ? "text-night-200" : "text-myth-700"}`}>{c.name}</p>
              <p className={`text-[10px] ${isDark ? "text-night-400" : "text-parchment-700"}`}>{c.role}</p>
              <div className="flex flex-wrap justify-center gap-1 mt-1.5">
                {c.traits.map((t) => (
                  <span key={t} className={`text-[9px] px-1.5 py-0.5 rounded-full
                    ${isDark ? "bg-night-700 text-night-300" : "bg-parchment-200 text-parchment-700"}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <Link
        href="/personajes"
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
          shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200
          ${isDark
            ? "bg-night-500 hover:bg-night-600 text-white"
            : "bg-myth-500 hover:bg-myth-600 text-white"}`}
      >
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
        className={`text-sm xl:text-base leading-relaxed ${isDark ? "text-night-300" : "text-parchment-700"}`}
      />
      <Link
        href="/noticias"
        className={`mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
          text-sm font-semibold transition-all duration-200
          shadow hover:shadow-md hover:-translate-y-0.5
          ${ isDark
            ? "bg-night-600 text-white hover:bg-night-500"
            : "bg-myth-500 text-white hover:bg-myth-600"}`}
      >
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
        <p className={`mt-2 text-sm xl:text-base leading-relaxed ${isDark ? "text-night-300" : "text-parchment-700"}`}>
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
              <h3 className={`text-base font-bold ${isDark ? "text-night-200" : "text-myth-700"}`}>
                {item.title}
              </h3>
              <p className={`text-sm xl:text-base leading-relaxed ${isDark ? "text-night-300" : "text-parchment-800"}`}>
                {item.fact}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className={`flex items-center justify-center gap-1.5 text-[11px] font-semibold py-2 rounded-lg
        ${isDark ? "bg-night-700/40 text-night-400" : "bg-parchment-100 text-parchment-700"}`}>
        <span>📅</span>
        <span>{isDark ? content.norseLabel : content.greekLabel}</span>
      </div>
    </div>
  );
}

/* ── Contact ── */
function ContactCard({ isDark, content }: { isDark: boolean; content: BlockMap["home.contact"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1200);
  }

  return (
    <div className="p-6 sm:p-8 xl:p-10 space-y-5">
      <h2 className={`font-display text-2xl xl:text-3xl font-bold ${isDark ? "text-night-300" : "text-myth-700"}`}>
        {content.title}
      </h2>

      {content.pdfUrl && (
        <div id="descargas" className={`p-4 rounded-xl ${isDark ? "bg-night-700/60" : "bg-myth-50"}`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">📖</span>
            <div>
              <p className={`text-sm font-bold ${isDark ? "text-night-200" : "text-myth-700"}`}>{content.downloadTitle}</p>
              <p className={`text-xs mt-0.5 ${isDark ? "text-night-400" : "text-parchment-700"}`}>{content.downloadSubtitle}</p>
            </div>
          </div>
          <a href={safeSrc(content.pdfUrl)} download
            className={`mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors
              ${isDark ? "bg-night-500 text-white hover:bg-night-400" : "bg-myth-500 text-white hover:bg-myth-600"}`}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {content.downloadButton}
          </a>
        </div>
      )}

      {status === "sent" ? (
        <div className={`flex items-center gap-3 p-4 rounded-xl text-sm font-medium
          ${isDark ? "bg-green-900/30 text-green-300" : "bg-green-50 text-green-700"}`}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path d="M5 13l4 4L19 7" />
          </svg>
          {content.successMessage}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div className="grid grid-cols-2 gap-3">
            <input name="name" type="text" required placeholder="Nombre"
              className={`w-full px-3 py-2 rounded-lg text-xs border outline-none transition-colors
                ${isDark
                  ? "bg-night-700 border-night-600 text-night-100 placeholder:text-night-500 focus:ring-2 focus:ring-night-400/30"
                  : "bg-white border-parchment-700 text-parchment-900 placeholder:text-parchment-400 focus:ring-2 focus:ring-myth-400/30"}`} />
            <input name="email" type="email" required placeholder="Email"
              className={`w-full px-3 py-2 rounded-lg text-xs border outline-none transition-colors
                ${isDark
                  ? "bg-night-700 border-night-600 text-night-100 placeholder:text-night-500 focus:ring-2 focus:ring-night-400/30"
                  : "bg-white border-parchment-700 text-parchment-900 placeholder:text-parchment-400 focus:ring-2 focus:ring-myth-400/30"}`} />
          </div>
          <textarea name="message" required rows={3} placeholder="Tu mensaje…"
            className={`w-full px-3 py-2 rounded-lg text-xs resize-none border outline-none transition-colors
              ${isDark
                ? "bg-night-700 border-night-600 text-night-100 placeholder:text-night-500 focus:ring-2 focus:ring-night-400/30"
                : "bg-white border-parchment-700 text-parchment-900 placeholder:text-parchment-400 focus:ring-2 focus:ring-myth-400/30"}`} />
          <button type="submit" disabled={status === "sending"}
            className={`w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-colors disabled:opacity-60
              ${isDark ? "bg-night-500 hover:bg-night-400" : "bg-myth-500 hover:bg-myth-600"}`}>
            {status === "sending" ? "Enviando…" : content.submitLabel}
          </button>
        </form>
      )}
    </div>
  );
}
