import type { books, characters, curiosities, mythologies, news } from "@/db/schema";

export interface NavItem {
  label: string;
  href: string;
}

/** Forma de cada bloque de contenido, por clave. */
export interface BlockMap {
  "home.hero": {
    line1: string;
    line2: string;
    subtitle: string;
    cta1: string;
    cta2: string;
    ctaChapter: string;
    ctaBuy: string;
  };
  "home.map": {
    author: string;
    books: string;
    characters: string;
    news: string;
    curiosities: string;
    contact: string;
    scrollHint: string;
  };
  "home.author": { title: string; emoji: string; body: string; cta: string };
  "home.books": { title: string; body: string; cta: string };
  "home.characters": { title: string; subtitle: string; cta: string };
  "home.news": { title: string; body: string; cta: string };
  "home.curiosities": {
    title: string;
    greekSubtitle: string;
    norseSubtitle: string;
    greekLabel: string;
    norseLabel: string;
  };
  "home.contact": {
    title: string;
    downloadTitle: string;
    downloadSubtitle: string;
    downloadButton: string;
    pdfUrl: string;
    submitLabel: string;
    successMessage: string;
    formNotice: string;
  };
  "page.author": { title: string; photo: string; photoAlt: string; body: string };
  "page.books": { title: string; body: string; chooseTitle: string };
  "page.characters": { title: string; subtitle: string };
  "page.news": { title: string; subtitle: string };
  "site.header": { logo: string; navItems: NavItem[] };
  "site.footer": { title: string; copyrightHolder: string; rights: string; tagline: string };
  "site.theme": {
    mapLight: string;
    mapDark: string;
    boatLight: string;
    boatDark: string;
    markerLight: string;
    markerDark: string;
    badgeLight: string;
    badgeDark: string;
  };
}

export type BlockKey = keyof BlockMap;

export type Mythology = typeof mythologies.$inferSelect;
export type Book = typeof books.$inferSelect;
export type Character = typeof characters.$inferSelect;
export type NewsItem = typeof news.$inferSelect;
export type Curiosity = typeof curiosities.$inferSelect;
