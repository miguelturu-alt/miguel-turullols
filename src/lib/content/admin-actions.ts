"use server";

import { requireAdmin } from "@/lib/auth/guard";
import { getBlockForAdmin, listForAdmin, mythologyOptions, type AdminItem } from "./admin-queries";
import { BLOCK_MAP, isCollectionName } from "./fields";
import type { BlockKey } from "./types";
import type { FieldOption } from "./fields";

/* Lecturas bajo demanda para el modo edición: así la web pública no lleva estos datos en su HTML. */

export async function loadBlock(key: string): Promise<Record<string, unknown> | null> {
  await requireAdmin();
  if (!BLOCK_MAP[key]) return null;
  return (await getBlockForAdmin(key as BlockKey)) as Record<string, unknown>;
}

export async function loadCollection(
  name: string,
): Promise<{ items: AdminItem[]; options: Record<string, FieldOption[]> } | null> {
  await requireAdmin();
  if (!isCollectionName(name)) return null;
  const [items, mythologies] = await Promise.all([
    listForAdmin(name),
    name === "books" ? mythologyOptions() : Promise.resolve([]),
  ]);
  return { items, options: { mythologies } };
}

export async function loadItem(
  name: string,
  id: number,
): Promise<{ item: AdminItem; options: Record<string, FieldOption[]> } | null> {
  await requireAdmin();
  if (!isCollectionName(name)) return null;
  const items = await listForAdmin(name);
  const item = items.find((i) => i.id === id);
  if (!item) return null;
  return { item, options: { mythologies: name === "books" ? await mythologyOptions() : [] } };
}
