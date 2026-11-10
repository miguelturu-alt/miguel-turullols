import { BLOCK_DEFAULTS } from "./defaults";
import type { BlockKey, BlockMap } from "./types";

/**
 * Mezcla lo guardado con los valores por defecto: si falta un campo (o tiene un tipo
 * distinto al esperado), se usa el valor inicial, de modo que nunca se rompa el render.
 */
export function mergeBlock<K extends BlockKey>(
  key: K,
  stored: Record<string, unknown> | undefined,
): BlockMap[K] {
  const defaults = BLOCK_DEFAULTS[key] as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [field, fallback] of Object.entries(defaults)) {
    const value = stored?.[field];
    const sameKind =
      value !== undefined &&
      value !== null &&
      (Array.isArray(fallback) ? Array.isArray(value) : typeof value === typeof fallback);
    out[field] = sameKind ? value : fallback;
  }
  return out as BlockMap[K];
}
