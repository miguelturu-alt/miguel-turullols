import { buildSchema, type FieldDef } from "./fields";
import { sanitizeRichText } from "./sanitize";

export type Prepared =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; error: string };

/** Valida los datos contra el registro de campos y limpia el HTML de los textos enriquecidos. */
export function prepareData(fields: FieldDef[], input: unknown): Prepared {
  const parsed = buildSchema(fields).safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Los datos no son válidos." };
  }
  const data: Record<string, unknown> = { ...parsed.data };
  for (const f of fields) {
    if (f.type === "richtext" && typeof data[f.name] === "string") {
      data[f.name] = sanitizeRichText(data[f.name] as string);
    }
  }
  return { ok: true, data };
}

/** URLs de archivos (imagen o PDF) que cambian o desaparecen entre dos versiones de un registro. */
export function replacedFileUrls(
  fields: FieldDef[],
  before: Record<string, unknown> | undefined | null,
  after: Record<string, unknown> | null,
): string[] {
  if (!before) return [];
  const urls: string[] = [];
  for (const f of fields) {
    if (f.type !== "image" && f.type !== "file") continue;
    const old = before[f.name];
    if (typeof old === "string" && old && old !== after?.[f.name]) urls.push(old);
  }
  return urls;
}

/** ¿El error de la base de datos es una violación de unicidad (p. ej. slug repetido)? */
export function isUniqueViolation(err: unknown): boolean {
  let current: unknown = err;
  for (let i = 0; i < 4 && current && typeof current === "object"; i++) {
    if ((current as { code?: unknown }).code === "23505") return true;
    current = (current as { cause?: unknown }).cause;
  }
  return false;
}
