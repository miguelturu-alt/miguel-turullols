import { and, asc, desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { getDb } from "@/db";
import { books, characters, contentBlocks, curiosities, mythologies, news } from "@/db/schema";
import { mergeBlock } from "./merge";
import type {
  BlockKey,
  BlockMap,
  Book,
  Character,
  Curiosity,
  Mythology,
  NewsItem,
} from "./types";

/** Etiqueta de caché: toda escritura la invalida (ver actions.ts). */
export const CONTENT_TAG = "content";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cached = <A extends any[], R>(fn: (...args: A) => Promise<R>, name: string) =>
  unstable_cache(fn, ["content", name], { tags: [CONTENT_TAG] });

/* ─────────────────────────── Bloques ─────────────────────────── */

const loadStoredBlocks = cached(async () => {
  const rows = await getDb().select().from(contentBlocks);
  return Object.fromEntries(rows.map((r) => [r.key, r.data])) as Record<string, Record<string, unknown>>;
}, "blocks");

export async function getBlock<K extends BlockKey>(key: K): Promise<BlockMap[K]> {
  const stored = await loadStoredBlocks();
  return mergeBlock(key, stored[key]);
}

/* ─────────────────────────── Colecciones ─────────────────────────── */

export const getMythologies = cached(async (): Promise<Mythology[]> => {
  return getDb().select().from(mythologies).orderBy(asc(mythologies.sortOrder), asc(mythologies.id));
}, "mythologies");

export const getMythologyBySlug = cached(async (slug: string): Promise<Mythology | null> => {
  const [row] = await getDb().select().from(mythologies).where(eq(mythologies.slug, slug)).limit(1);
  return row ?? null;
}, "mythology-by-slug");

export const getBooks = cached(async (mythologyId: number): Promise<Book[]> => {
  return getDb()
    .select()
    .from(books)
    .where(and(eq(books.mythologyId, mythologyId), eq(books.published, true)))
    .orderBy(asc(books.sortOrder), asc(books.id));
}, "books");

export const getCharacters = cached(async (): Promise<Character[]> => {
  return getDb().select().from(characters).orderBy(asc(characters.sortOrder), asc(characters.id));
}, "characters");

export const getNews = cached(async (): Promise<NewsItem[]> => {
  return getDb()
    .select()
    .from(news)
    .where(eq(news.published, true))
    .orderBy(desc(news.date), desc(news.id));
}, "news");

export const getNewsBySlug = cached(async (slug: string): Promise<NewsItem | null> => {
  const [row] = await getDb()
    .select()
    .from(news)
    .where(and(eq(news.slug, slug), eq(news.published, true)))
    .limit(1);
  return row ?? null;
}, "news-by-slug");

export const getCuriosities = cached(async (): Promise<Curiosity[]> => {
  return getDb().select().from(curiosities).orderBy(asc(curiosities.sortOrder), asc(curiosities.id));
}, "curiosities");

/* ─────────────────────────── Utilidades de presentación ─────────────────────────── */

/** «14 de marzo de 2026» a partir de una fecha ISO yyyy-mm-dd. */
export function formatDateEs(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
