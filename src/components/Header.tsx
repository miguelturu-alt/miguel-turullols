"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggle, type ThemeBadges } from "./ThemeToggle";
import type { BlockMap } from "@/lib/content/types";
import { EditButton } from "@/components/admin/EditButton";

export function Header({
  content,
  badges,
}: {
  content: BlockMap["site.header"];
  badges: ThemeBadges;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full
        bg-parchment-50/80 dark:bg-night-950/80
        backdrop-blur-md border-b border-parchment-200/50 dark:border-night-700/50
        transition-colors duration-300"
      role="banner"
    >
      <EditButton
        title="Cabecera y menú"
        sections={[{ label: "Menú", kind: "block", key: "site.header" }]}
        className="absolute top-3 right-32 md:right-auto md:left-1/2 md:-translate-x-1/2"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-display font-semibold
              text-azure-700 dark:text-night-300 hover:text-azure-500 dark:hover:text-night-200
              transition-colors"
            aria-label="Ir al inicio"
          >
            <span>{content.logo}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
            {content.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-lg text-sm font-medium
                  text-parchment-800 dark:text-night-200
                  hover:bg-parchment-200/60 dark:hover:bg-night-700/60
                  transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle badges={badges} />
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle badges={badges} />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="p-2 rounded-lg text-parchment-800 dark:text-night-200
                hover:bg-parchment-200/60 dark:hover:bg-night-700/60
                transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation — curtain slide */}
      <nav
        id="mobile-menu"
        aria-label="Menú móvil"
        aria-hidden={!menuOpen}
        className={`md:hidden absolute top-full inset-x-0 overflow-hidden shadow-lg
          border-parchment-200/50 dark:border-night-700/50
          bg-parchment-50/95 dark:bg-night-950/95 backdrop-blur-md
          transition-[max-height,opacity] duration-300 ease-in-out
          ${menuOpen
            ? "max-h-96 opacity-100 border-t"
            : "max-h-0 opacity-0 border-t-0"
          }`}
      >
        <div className="px-4 py-3 space-y-1">
          {content.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="block px-4 py-3 rounded-lg text-base font-medium
                text-parchment-800 dark:text-night-200
                hover:bg-parchment-200/60 dark:hover:bg-night-700/60
                transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
