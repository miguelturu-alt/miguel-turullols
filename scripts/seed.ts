import "./env";
import { count, eq } from "drizzle-orm";
import { getDb } from "../src/db";
import { books, characters, contentBlocks, curiosities, mythologies, news } from "../src/db/schema";
import {
  BLOCK_DEFAULTS,
  DEFAULT_BOOKS,
  DEFAULT_CHARACTERS,
  DEFAULT_CURIOSITIES,
  DEFAULT_MYTHOLOGIES,
  DEFAULT_NEWS,
} from "../src/lib/content/defaults";

/**
 * Carga el contenido inicial. Es repetible:
 *  - los bloques solo se crean si faltan (con --force se sobrescriben con los valores iniciales);
 *  - cada colección solo se rellena si está vacía, así que nunca duplica ni pisa lo ya editado.
 */
async function main() {
  const force = process.argv.includes("--force");
  const db = getDb();

  for (const [key, data] of Object.entries(BLOCK_DEFAULTS)) {
    const insert = db.insert(contentBlocks).values({ key, data: data as Record<string, unknown> });
    if (force) {
      await insert.onConflictDoUpdate({ target: contentBlocks.key, set: { data: data as Record<string, unknown>, updatedAt: new Date() } });
    } else {
      await insert.onConflictDoNothing();
    }
  }
  console.log(`Bloques: ${Object.keys(BLOCK_DEFAULTS).length} comprobados${force ? " (sobrescritos)" : ""}.`);

  const isEmpty = async (table: typeof mythologies | typeof books | typeof characters | typeof news | typeof curiosities) => {
    const [row] = await db.select({ n: count() }).from(table);
    return (row?.n ?? 0) === 0;
  };

  if (await isEmpty(mythologies)) {
    await db.insert(mythologies).values(DEFAULT_MYTHOLOGIES);
    console.log(`Mitologías: ${DEFAULT_MYTHOLOGIES.length} creadas.`);
  } else console.log("Mitologías: ya había datos, no se toca.");

  if (await isEmpty(books)) {
    const all = await db.select().from(mythologies);
    const bySlug = new Map(all.map((m) => [m.slug, m.id]));
    for (const { mythologySlug, ...book } of DEFAULT_BOOKS) {
      const mythologyId = bySlug.get(mythologySlug);
      if (!mythologyId) throw new Error(`No existe la mitología ${mythologySlug}`);
      await db.insert(books).values({ ...book, mythologyId });
    }
    console.log(`Libros: ${DEFAULT_BOOKS.length} creados.`);
  } else console.log("Libros: ya había datos, no se toca.");

  if (await isEmpty(characters)) {
    await db.insert(characters).values(DEFAULT_CHARACTERS.map((c, i) => ({ ...c, imageUrl: "", sortOrder: i })));
    console.log(`Personajes: ${DEFAULT_CHARACTERS.length} creados.`);
  } else console.log("Personajes: ya había datos, no se toca.");

  if (await isEmpty(news)) {
    await db.insert(news).values(DEFAULT_NEWS.map((n) => ({ ...n, imageUrl: "", published: true })));
    console.log(`Noticias: ${DEFAULT_NEWS.length} creadas.`);
  } else console.log("Noticias: ya había datos, no se toca.");

  if (await isEmpty(curiosities)) {
    const rows = [
      ...DEFAULT_CURIOSITIES.greek.map((c, i) => ({ ...c, theme: "greek" as const, sortOrder: i })),
      ...DEFAULT_CURIOSITIES.norse.map((c, i) => ({ ...c, theme: "norse" as const, sortOrder: i })),
    ];
    await db.insert(curiosities).values(rows);
    console.log(`Curiosidades: ${rows.length} creadas.`);
  } else console.log("Curiosidades: ya había datos, no se toca.");

  // Comprobación rápida de que el libro quedó enlazado a su mitología.
  const [linked] = await db.select({ n: count() }).from(books).innerJoin(mythologies, eq(books.mythologyId, mythologies.id));
  console.log(`Libros enlazados a una mitología: ${linked?.n ?? 0}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
