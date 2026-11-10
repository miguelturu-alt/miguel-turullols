"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { BlockMap } from "@/lib/content/types";
import { EditButton } from "@/components/admin/EditButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { canOptimize, safeSrc } from "@/lib/content/image";

export interface HeroBook {
  title: string;
  coverUrl: string;
  coverAlt: string;
  amazonUrl: string;
}

const primaryCta =
  "inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-xl " +
  "text-base font-semibold text-white " +
  "bg-azure-600 hover:bg-azure-700 dark:bg-night-600 dark:hover:bg-night-700 " +
  "shadow-lg hover:shadow-xl hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 " +
  "transition-all duration-200";

const secondaryCta =
  "inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-xl " +
  "text-base font-semibold " +
  "border-2 border-azure-600 dark:border-night-300 " +
  "text-azure-800 dark:text-night-200 bg-white/60 dark:bg-night-900/50 " +
  "hover:bg-white dark:hover:bg-night-800 transition-colors duration-200";

const quietLink =
  "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-base font-semibold underline underline-offset-4 " +
  "text-azure-800 dark:text-night-200 hover:text-azure-600 dark:hover:text-night-100 transition-colors";

export function Hero({
  content,
  book,
  chapterUrl,
}: {
  content: BlockMap["home.hero"];
  book?: HeroBook | null;
  chapterUrl?: string;
}) {
  const [scrollY, setScrollY] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    function handleScroll() {
      setScrollY(window.scrollY);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [reduced]);

  const y = reduced ? 0 : scrollY;
  const hasChapter = Boolean(chapterUrl);
  const hasBuy = Boolean(book?.amazonUrl);

  return (
    <section
      id="inicio"
      className="hero-viewport snap-start relative flex items-center justify-center overflow-hidden py-8 lg:py-0"
      aria-label="Sección de bienvenida"
    >
      <EditButton title="Portada" sections={[{ label: "Texto", kind: "block", key: "home.hero" }]} className="absolute top-4 right-4" />

      {/* Sky gradient background */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: `linear-gradient(to bottom, var(--color-sky-top), var(--color-sky-bottom))`,
        }}
        aria-hidden="true"
      />

      {/* Decorative floating clouds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="cloud absolute top-[15%] left-0 w-36 h-14 rounded-full
            bg-white/55 dark:bg-night-400/20 blur-[2px]"
          style={{ animationDuration: "45s", animationDelay: "-15s" }}
        />
        <div
          className="cloud-right absolute top-[28%] left-0 w-52 h-16 rounded-full
            bg-white/45 dark:bg-night-400/20 blur-[3px]"
          style={{ animationDuration: "60s", animationDelay: "-25s" }}
        />
        <div
          className="cloud absolute top-[42%] left-0 w-28 h-10 rounded-full
            bg-white/50 dark:bg-night-400/20 blur-[2px]"
          style={{ animationDuration: "35s", animationDelay: "-28s" }}
        />
      </div>

      {/* Parallax stars (dark mode only) */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500 pointer-events-none"
        aria-hidden="true"
      >
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full star-twinkle"
            style={{
              top: `${(i * 37 + 13) % 60}%`,
              left: `${(i * 53 + 7) % 100}%`,
              animationDelay: `${(i * 0.3) % 3}s`,
              animationDuration: `${1.5 + (i % 4) * 0.7}s`,
              transform: `translateY(${y * (0.01 + (i % 3) * 0.005)}px)`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-24 grid items-center gap-6 lg:gap-14
          text-center ${book ? "lg:grid-cols-[1.15fr_0.85fr] lg:text-left" : ""}`}
        style={{ transform: `translateY(${y * 0.3}px)` }}
      >
        <div className={book ? "" : "max-w-4xl mx-auto"}>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight text-balance">
            <span className="block text-azure-800 dark:text-night-300 drop-shadow-md">
              {content.line1}
            </span>
            <span className="block text-azure-600 dark:text-night-400 drop-shadow-lg">
              {content.line2}
            </span>
          </h1>

          <p className={`mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl font-normal
            text-parchment-900 dark:text-night-100 max-w-2xl text-balance ${book ? "mx-auto lg:mx-0" : "mx-auto"}`}>
            {content.subtitle}
          </p>

          <div className={`mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4
            ${book ? "lg:justify-start" : ""}`}>
            {hasChapter && (
              <a href={safeSrc(chapterUrl!)} download className={primaryCta}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {content.ctaChapter}
              </a>
            )}
            {hasBuy && (
              <a href={book!.amazonUrl} target="_blank" rel="noopener noreferrer" className={hasChapter ? secondaryCta : primaryCta}>
                {content.ctaBuy}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            )}
          </div>

          <div className={`mt-3 flex flex-wrap items-center justify-center gap-x-2 ${book ? "lg:justify-start" : ""}`}>
            <a href="#sobre-el-autor" className={quietLink}>{content.cta1}</a>
            <span aria-hidden="true" className="text-parchment-700 dark:text-night-400">·</span>
            <a href="#libros" className={quietLink}>{content.cta2}</a>
          </div>
        </div>

        {book && (
          <figure className="order-first lg:order-last mx-auto motion-safe:animate-slide-up">
            <Image
              src={book.coverUrl}
              unoptimized={!canOptimize(book.coverUrl)}
              alt={book.coverAlt || `Portada de ${book.title}`}
              width={400}
              height={600}
              priority
              className="w-28 sm:w-40 lg:w-72 h-auto rounded-2xl shadow-2xl ring-1 ring-black/10"
              sizes="(max-width: 640px) 112px, (max-width: 1024px) 160px, 288px"
            />
          </figure>
        )}
      </div>

      {/* Scroll indicator — fades out as user starts scrolling */}
      <div
        className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-1
          text-parchment-800 dark:text-night-300 motion-safe:animate-float pointer-events-none
          transition-opacity duration-300"
        style={{ opacity: Math.max(0, 1 - y / 80) }}
        aria-hidden="true"
      >
        <span className="text-xs font-semibold tracking-widest uppercase">Desliza</span>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M19 14l-7 7m0 0l-7-7" />
        </svg>
      </div>
    </section>
  );
}
