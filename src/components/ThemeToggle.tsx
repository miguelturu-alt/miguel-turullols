"use client";

import { useTheme } from "@/context/ThemeContext";
import Image from "next/image";
import { canOptimize } from "@/lib/content/image";

export interface ThemeBadges {
  light: string;
  dark: string;
}

export function ThemeToggle({ badges }: { badges: ThemeBadges }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
      className="relative flex items-center justify-center w-12 h-12 rounded-full
        bg-parchment-200/60 dark:bg-night-700/60
        hover:bg-parchment-300/80 dark:hover:bg-night-600/80
        transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-myth-500"
    >
      {/* Greek badge (light mode) */}
      <Image
        src={badges.light}
        unoptimized={!canOptimize(badges.light)}
        alt="Tema griego"
        width={32}
        height={32}
        className={`absolute transition-all duration-500 ${
          isDark
            ? "opacity-0 rotate-90 scale-50"
            : "opacity-100 rotate-0 scale-100"
        }`}
        aria-hidden="true"
      />

      {/* Nordic badge (dark mode) */}
      <Image
        src={badges.dark}
        unoptimized={!canOptimize(badges.dark)}
        alt="Tema nórdico"
        width={32}
        height={32}
        className={`absolute transition-all duration-500 ${
          isDark
            ? "opacity-100 rotate-0 scale-100"
            : "opacity-0 -rotate-90 scale-50"
        }`}
        aria-hidden="true"
      />
    </button>
  );
}
