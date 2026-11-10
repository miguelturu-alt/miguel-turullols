"use server";

import { asc, eq, max } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { getDb } from "@/db";
import { books, characters, contentBlocks, curiosities, mythologies, news } from "@/db/schema";
import { requireAdmin } from "@/lib/auth/guard";
import { deleteBlobs } from "./blob";
import { BLOCK_MAP, COLLECTION_MAP, isCollectionName, type CollectionName } from "./fields";
import { isUniqueViolation, prepareData, replacedFileUrls } from "./prepare";
import { CONTENT_TAG } from "./queries";

export type ActionResult = { ok: true; id?: number } | { ok: false; error: string };

// Las tablas se tratan de forma genérica; los datos ya se han validado con el registro de campos.
/* eslint-disable @typescript-eslint/no-explicit-any */
const TABLES: Record<CollectionName, any> = { mythologies, books, characters, news, curiosities };
/* eslint-enable @typescript-eslint/no-explicit-any */

const DUPLICATE = "Ya existe otro elemento con esa dirección (slug). Elige otra.";
const FAILED = "No se ha podido guardar. Inténtalo de nuevo.";
const UNAUTHORIZED = "Tu sesión ha caducado. Vuelve a iniciar sesión.";

/** Hace visibles los cambios en las páginas públicas en la siguiente visita. */
function publish() {
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

async function guard(): Promise<ActionResult | null> {
  try {
    await requireAdmin();
    return null;
  } catch {
    return { ok: false, error: UNAUTHORIZED };
  }
}

/* ─────────────────────────── Bloques ─────────────────────────── */

export async function saveBlock(key: string, input: unknown): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;

  const def = BLOCK_MAP[key];
  if (!def) return { ok: false, error: "Bloque desconocido." };
  const prepared = prepareData(def.fields, input);
  if (!prepared.ok) return prepared;

  try {
    const db = getDb();
    const [old] = await db.select().from(contentBlocks).where(eq(contentBlocks.key, key)).limit(1);
    await db
      .insert(contentBlocks)
      .values({ key, data: prepared.data })
      .onConflictDoUpdate({ target: contentBlocks.key, set: { data: prepared.data, updatedAt: new Date() } });
    await deleteBlobs(replacedFileUrls(def.fields, old?.data, prepared.data));
    publish();
    return { ok: true };
  } catch (err) {
    console.error("saveBlock", err);
    return { ok: false, error: FAILED };
  }
}

/* ─────────────────────────── Colecciones ─────────────────────────── */

export async function createItem(collection: string, input: unknown): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  if (!isCollectionName(collection)) return { ok: false, error: "Colección desconocida." };

  const def = COLLECTION_MAP[collection];
  const prepared = prepareData(def.fields, input);
  if (!prepared.ok) return prepared;

  try {
    const table = TABLES[collection];
    const values: Record<string, unknown> = { ...prepared.data };
    if (def.sortable) {
      const [row] = await getDb().select({ m: max(table.sortOrder) }).from(table);
      values.sortOrder = ((row?.m as number | null) ?? -1) + 1;
    }
    const [created] = await getDb().insert(table).values(values).returning({ id: table.id });
    publish();
    return { ok: true, id: created.id as number };
  } catch (err) {
    if (isUniqueViolation(err)) return { ok: false, error: DUPLICATE };
    console.error("createItem", err);
    return { ok: false, error: FAILED };
  }
}

export async function updateItem(collection: string, id: number, input: unknown): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  if (!isCollectionName(collection)) return { ok: false, error: "Colección desconocida." };

  const def = COLLECTION_MAP[collection];
  const prepared = prepareData(def.fields, input);
  if (!prepared.ok) return prepared;

  try {
    const table = TABLES[collection];
    const db = getDb();
    const [old] = await db.select().from(table).where(eq(table.id, id)).limit(1);
    if (!old) return { ok: false, error: "El elemento ya no existe." };
    await db.update(table).set(prepared.data).where(eq(table.id, id));
    await deleteBlobs(replacedFileUrls(def.fields, old, prepared.data));
    publish();
    return { ok: true, id };
  } catch (err) {
    if (isUniqueViolation(err)) return { ok: false, error: DUPLICATE };
    console.error("updateItem", err);
    return { ok: false, error: FAILED };
  }
}

export async function deleteItem(collection: string, id: number): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  if (!isCollectionName(collection)) return { ok: false, error: "Colección desconocida." };

  const def = COLLECTION_MAP[collection];
  try {
    const table = TABLES[collection];
    const db = getDb();
    const [old] = await db.select().from(table).where(eq(table.id, id)).limit(1);
    if (!old) return { ok: true };

    const urls = replacedFileUrls(def.fields, old, null);
    if (collection === "mythologies") {
      // Los libros de la mitología se borran en cascada: también sus archivos.
      const inner = await db.select().from(books).where(eq(books.mythologyId, id));
      for (const b of inner) urls.push(...replacedFileUrls(COLLECTION_MAP.books.fields, b, null));
    }
    await db.delete(table).where(eq(table.id, id));
    await deleteBlobs(urls);
    publish();
    return { ok: true };
  } catch (err) {
    console.error("deleteItem", err);
    return { ok: false, error: FAILED };
  }
}

export async function moveItem(
  collection: string,
  id: number,
  direction: "up" | "down",
): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  if (!isCollectionName(collection) || !COLLECTION_MAP[collection].sortable) {
    return { ok: false, error: "Esta colección no se puede reordenar." };
  }

  try {
    const table = TABLES[collection];
    const db = getDb();
    const rows = (await db
      .select({ id: table.id })
      .from(table)
      .orderBy(asc(table.sortOrder), asc(table.id))) as Array<{ id: number }>;
    const ids = rows.map((r) => r.id);
    const from = ids.indexOf(id);
    const to = direction === "up" ? from - 1 : from + 1;
    if (from < 0 || to < 0 || to >= ids.length) return { ok: true };

    [ids[from], ids[to]] = [ids[to], ids[from]];
    // Se renumera todo para que el orden sea siempre consecutivo, en una sola operación.
    const updates = ids.map((rowId, index) =>
      db.update(table).set({ sortOrder: index }).where(eq(table.id, rowId)),
    );
    await db.batch(updates as unknown as [(typeof updates)[number], ...(typeof updates)[number][]]);
    publish();
    return { ok: true };
  } catch (err) {
    console.error("moveItem", err);
    return { ok: false, error: FAILED };
  }
}
