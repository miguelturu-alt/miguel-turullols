"use client";

import { useEffect, useState } from "react";
import type { BlockMap } from "@/lib/content/types";
import { EditButton } from "@/components/admin/EditButton";

export function Hero({ content }: { content: BlockMap["home.hero"] }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    function handleScroll() {
      setScrollY(window.scrollY);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="snap-start relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden"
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
              transform: `translateY(${scrollY * (0.01 + (i % 3) * 0.005)}px)`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto pb-24"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight text-balance">
          <span className="block text-azure-700 dark:text-night-300 drop-shadow-md">
            {content.line1}
          </span>
          <span className="block text-azure-500 dark:text-night-400 drop-shadow-lg">
            {content.line2}
          </span>
        </h1>

        <p className="mt-4 sm:mt-6 text-base sm:text-xl md:text-2xl font-light
          text-parchment-800 dark:text-night-200 max-w-2xl mx-auto text-balance">
          {content.subtitle}
        </p>

        <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href="#sobre-el-autor"
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-full
              text-sm sm:text-base font-semibold
              bg-azure-500 dark:bg-night-500 text-white
              hover:bg-azure-600 dark:hover:bg-night-600
              shadow-lg hover:shadow-xl
              transform hover:-translate-y-0.5
              transition-all duration-300"
          >
            {content.cta1}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>

          <a
            href="#libros"
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-full
              text-sm sm:text-base font-semibold
              border-2 border-azure-400 dark:border-night-400
              text-azure-700 dark:text-night-300
              hover:bg-azure-50 dark:hover:bg-night-800
              transition-all duration-300"
          >
            {content.cta2}
          </a>
        </div>
      </div>

      {/* Scroll indicator — fades out as user starts scrolling */}
      <div
        className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2
          text-parchment-700 dark:text-night-400 animate-bounce pointer-events-none
          transition-opacity duration-300"
        style={{ opacity: Math.max(0, 1 - scrollY / 80) }}
        aria-hidden="true"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M19 14l-7 7m0 0l-7-7" />
        </svg>
      </div>
    </section>
  );
}
