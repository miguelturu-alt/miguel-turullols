import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { books, characters, contentBlocks, curiosities, mythologies, news } from "@/db/schema";
import { COLLECTION_MAP, type CollectionName, type FieldOption } from "./fields";
import { mergeBlock } from "./merge";
import type { BlockKey, BlockMap } from "./types";

/* Lecturas para el panel de administración: sin caché y con los borradores incluidos. */

export async function getBlockForAdmin<K extends BlockKey>(key: K): Promise<BlockMap[K]> {
  const [row] = await getDb().select().from(contentBlocks).where(eq(contentBlocks.key, key)).limit(1);
  return mergeBlock(key, row?.data);
}

export interface AdminItem {
  id: number;
  /** Valores de los campos del formulario (los selects numéricos van como texto). */
  values: Record<string, unknown>;
  title: string;
  subtitle: string;
  published?: boolean;
}

export async function listForAdmin(name: CollectionName): Promise<AdminItem[]> {
  const db = getDb();
  let rows: Array<Record<string, unknown> & { id: number }>;
  switch (name) {
    case "mythologies":
      rows = await db.select().from(mythologies).orderBy(asc(mythologies.sortOrder), asc(mythologies.id));
      break;
    case "books":
      rows = await db.select().from(books).orderBy(asc(books.sortOrder), asc(books.id));
      break;
    case "characters":
      rows = await db.select().from(characters).orderBy(asc(characters.sortOrder), asc(characters.id));
      break;
    case "news":
      rows = await db.select().from(news).orderBy(desc(news.date), desc(news.id));
      break;
    case "curiosities":
      rows = await db.select().from(curiosities).orderBy(asc(curiosities.theme), asc(curiosities.sortOrder), asc(curiosities.id));
      break;
  }

  const def = COLLECTION_MAP[name];
  return rows.map((row) => {
    const values: Record<string, unknown> = {};
    for (const f of def.fields) {
      const v = row[f.name];
      values[f.name] = f.type === "select" && f.numeric ? String(v ?? "") : v;
    }
    return {
      id: row.id,
      values,
      title: String(row[def.titleField] ?? ""),
      subtitle: def.subtitleField ? String(row[def.subtitleField] ?? "") : "",
      published: def.publishable ? Boolean(row.published) : undefined,
    };
  });
}

export async function mythologyOptions(): Promise<FieldOption[]> {
  const rows = await getDb().select().from(mythologies).orderBy(asc(mythologies.sortOrder), asc(mythologies.id));
  return rows.map((m) => ({ value: String(m.id), label: m.name }));
}
