"use client";

import { useEffect, useRef } from "react";
import type { BlockMap } from "@/lib/content/types";
import { EditButton } from "@/components/admin/EditButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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

export function Hero({ content }: { content: BlockMap["home.hero"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Parallax sin re-render: el scroll solo actualiza la variable CSS --sy de la sección.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reduced) {
      el?.style.setProperty("--sy", "0");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      // Más allá de la altura de la portada el valor ya no se ve: se deja de actualizar.
      el.style.setProperty("--sy", String(Math.min(window.scrollY, window.innerHeight)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="hero-viewport snap-start relative flex items-center justify-center overflow-hidden"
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
              transform: `translateY(calc(var(--sy, 0) * ${0.01 + (i % 3) * 0.005}px))`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto pb-24 will-change-transform"
        style={{ transform: "translateY(calc(var(--sy, 0) * 0.3px))" }}
      >
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight text-balance">
          <span className="block text-azure-800 dark:text-night-300 drop-shadow-md">
            {content.line1}
          </span>
          <span className="block text-azure-600 dark:text-night-400 drop-shadow-lg">
            {content.line2}
          </span>
        </h1>

        <p className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl
          text-parchment-900 dark:text-night-100 max-w-2xl mx-auto text-balance">
          {content.subtitle}
        </p>

        <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a href="#sobre-el-autor" className={primaryCta}>
            {content.cta1}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
          <a href="#libros" className={secondaryCta}>
            {content.cta2}
          </a>
        </div>
      </div>

      {/* Scroll indicator — fades out as user starts scrolling */}
      <div
        className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-1
          text-parchment-800 dark:text-night-300 motion-safe:animate-float pointer-events-none"
        style={{ opacity: "max(0, calc(1 - var(--sy, 0) / 80))" }}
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
