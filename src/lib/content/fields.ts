import { z } from "zod";
import { NEWS_COLORS } from "./palette";

/* ═══════════════════════════════════════════════════════════════════════════
   Registro de campos: una sola descripción de cada bloque y colección de la que
   salen los formularios (inline y /admin) y la validación del servidor.
   Este archivo no importa nada del servidor, así que lo pueden usar los clientes.
   ═══════════════════════════════════════════════════════════════════════════ */

export type FieldType =
  | "text"
  | "textarea"
  | "richtext"
  | "image"
  | "file"
  | "select"
  | "tags"
  | "boolean"
  | "date"
  | "slug"
  | "link"
  | "list";

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  hint?: string;
  required?: boolean;
  max?: number;
  /** select: opciones fijas. */
  options?: FieldOption[];
  /** select: las opciones las aporta la pantalla (p. ej. mitologías). */
  optionsFrom?: "mythologies";
  /** select: el valor es un número. */
  numeric?: boolean;
  /** list: campos de cada elemento. */
  itemFields?: FieldDef[];
  /** list: máximo de elementos. */
  maxItems?: number;
  /** Valor inicial al crear un elemento nuevo (por defecto, vacío). */
  defaultValue?: unknown;
  /** richtext: nombre del campo hermano que guarda el texto alternativo (image). */
  altField?: string;
}

export interface BlockDef {
  key: string;
  label: string;
  group: "Home" | "Páginas" | "Sitio";
  /** Ruta pública donde se ve el bloque. */
  path: string;
  fields: FieldDef[];
}

export type CollectionName = "mythologies" | "books" | "characters" | "news" | "curiosities";

export interface CollectionDef {
  name: CollectionName;
  label: string;
  singular: string;
  /** Campo que se usa como título en las listas. */
  titleField: string;
  /** Campo secundario para las listas. */
  subtitleField?: string;
  fields: FieldDef[];
  /** Tiene orden manual (subir/bajar). */
  sortable: boolean;
  /** Tiene campo `published`. */
  publishable: boolean;
  /** Ruta pública de la lista. */
  path: string;
}

/* ─────────────────────────── Validación ─────────────────────────── */

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Solo se aceptan rutas del propio sitio o URLs https. */
export function isSafeUrl(value: string): boolean {
  if (value === "") return true;
  if (value.startsWith("/")) return !value.startsWith("//") && !value.includes("\\");
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function fieldSchema(f: FieldDef): z.ZodType {
  switch (f.type) {
    case "text": {
      const s = z.string().trim().max(f.max ?? 300);
      return f.required ? s.min(1, `«${f.label}» es obligatorio.`) : s;
    }
    case "textarea": {
      const s = z.string().trim().max(f.max ?? 3000);
      return f.required ? s.min(1, `«${f.label}» es obligatorio.`) : s;
    }
    case "richtext": {
      const s = z.string().max(f.max ?? 60000);
      return f.required ? s.min(1, `«${f.label}» es obligatorio.`) : s;
    }
    case "slug":
      return z
        .string()
        .trim()
        .min(1, `«${f.label}» es obligatorio.`)
        .max(120)
        .regex(SLUG_RE, `«${f.label}» solo admite minúsculas, números y guiones.`);
    case "link":
    case "image":
    case "file": {
      const s = z
        .string()
        .trim()
        .max(1000)
        .refine(isSafeUrl, `«${f.label}» debe ser una ruta de la web o una URL https.`);
      return f.required ? s.min(1, `«${f.label}» es obligatorio.`) : s;
    }
    case "select": {
      const values = (f.options ?? []).map((o) => o.value);
      if (f.optionsFrom) {
        return f.numeric ? z.coerce.number().int().positive() : z.string().min(1);
      }
      return z.enum(values as [string, ...string[]], { message: `Valor no válido en «${f.label}».` });
    }
    case "tags":
      return z.array(z.string().trim().min(1).max(60)).max(20);
    case "boolean":
      return z.boolean();
    case "date":
      return z.string().regex(DATE_RE, `«${f.label}» debe ser una fecha válida.`);
    case "list":
      return z.array(buildSchema(f.itemFields ?? [])).max(f.maxItems ?? 30);
  }
}

export function buildSchema(fields: FieldDef[]) {
  const shape: Record<string, z.ZodType> = {};
  for (const f of fields) shape[f.name] = fieldSchema(f);
  return z.object(shape);
}

/** Valor vacío de un campo (para formularios de «Añadir»). */
export function emptyValue(f: FieldDef): unknown {
  if (f.defaultValue !== undefined) return f.defaultValue;
  switch (f.type) {
    case "tags":
    case "list":
      return [];
    case "boolean":
      return false;
    case "select":
      return f.numeric ? "" : (f.options?.[0]?.value ?? "");
    default:
      return "";
  }
}

export function emptyRecord(fields: FieldDef[]): Record<string, unknown> {
  return Object.fromEntries(fields.map((f) => [f.name, emptyValue(f)]));
}

/* ─────────────────────────── Bloques ─────────────────────────── */

const t = (name: string, label: string, extra: Partial<FieldDef> = {}): FieldDef => ({
  name,
  label,
  type: "text",
  ...extra,
});
const ta = (name: string, label: string, extra: Partial<FieldDef> = {}): FieldDef => ({
  name,
  label,
  type: "textarea",
  ...extra,
});
const rt = (name: string, label: string, extra: Partial<FieldDef> = {}): FieldDef => ({
  name,
  label,
  type: "richtext",
  ...extra,
});
const img = (name: string, label: string, extra: Partial<FieldDef> = {}): FieldDef => ({
  name,
  label,
  type: "image",
  ...extra,
});

export const BLOCKS: BlockDef[] = [
  {
    key: "home.hero",
    label: "Portada (Hero)",
    group: "Home",
    path: "/",
    fields: [
      t("line1", "Título, línea 1", { required: true }),
      t("line2", "Título, línea 2", { required: true }),
      ta("subtitle", "Subtítulo", { max: 500 }),
      t("cta1", "Texto del primer botón", { required: true }),
      t("cta2", "Texto del segundo botón", { required: true }),
      t("ctaChapter", "Botón de descarga del capítulo gratis"),
      t("ctaBuy", "Botón de compra (Amazon)"),
    ],
  },
  {
    key: "home.map",
    label: "Mapa: nombres de los puertos",
    group: "Home",
    path: "/",
    fields: [
      t("author", "Puerto 1 (autor)", { required: true, max: 24 }),
      t("books", "Puerto 2 (libros)", { required: true, max: 24 }),
      t("characters", "Puerto 3 (personajes)", { required: true, max: 24 }),
      t("news", "Puerto 4 (noticias)", { required: true, max: 24 }),
      t("curiosities", "Puerto 5 (curiosidades)", { required: true, max: 24 }),
      t("contact", "Puerto 6 (contacto)", { required: true, max: 24 }),
      t("scrollHint", "Mensaje de ayuda al hacer scroll"),
    ],
  },
  {
    key: "home.author",
    label: "Tarjeta: Sobre el autor",
    group: "Home",
    path: "/",
    fields: [
      t("title", "Título", { required: true }),
      t("emoji", "Emoji del separador", { max: 8 }),
      rt("body", "Texto"),
      t("cta", "Texto del botón", { required: true }),
    ],
  },
  {
    key: "home.books",
    label: "Tarjeta: Libros",
    group: "Home",
    path: "/",
    fields: [
      t("title", "Título", { required: true }),
      rt("body", "Texto"),
      t("cta", "Texto del botón", { required: true }),
    ],
  },
  {
    key: "home.characters",
    label: "Tarjeta: Personajes",
    group: "Home",
    path: "/",
    fields: [
      t("title", "Título", { required: true }),
      t("subtitle", "Subtítulo"),
      t("cta", "Texto del botón", { required: true }),
    ],
  },
  {
    key: "home.news",
    label: "Tarjeta: Noticias",
    group: "Home",
    path: "/",
    fields: [
      t("title", "Título", { required: true }),
      rt("body", "Texto"),
      t("cta", "Texto del botón", { required: true }),
    ],
  },
  {
    key: "home.curiosities",
    label: "Tarjeta: Curiosidades",
    group: "Home",
    path: "/",
    fields: [
      t("title", "Título", { required: true }),
      t("greekSubtitle", "Subtítulo (tema claro, griego)"),
      t("norseSubtitle", "Subtítulo (tema oscuro, nórdico)"),
      t("greekLabel", "Etiqueta de la curiosidad griega"),
      t("norseLabel", "Etiqueta de la curiosidad nórdica"),
    ],
  },
  {
    key: "home.contact",
    label: "Tarjeta: Contacto",
    group: "Home",
    path: "/",
    fields: [
      t("title", "Título", { required: true }),
      t("downloadTitle", "Caja de descarga: título"),
      t("downloadSubtitle", "Caja de descarga: subtítulo"),
      t("downloadButton", "Caja de descarga: texto del botón"),
      { name: "pdfUrl", label: "PDF del capítulo de prueba", type: "file" },
      t("submitLabel", "Texto del botón de enviar"),
      t("successMessage", "Mensaje tras enviar"),
      ta("formNotice", "Aviso mientras el formulario no está activo", { max: 300 }),
    ],
  },
  {
    key: "page.author",
    label: "Página: Sobre el autor",
    group: "Páginas",
    path: "/autor",
    fields: [
      t("title", "Título", { required: true }),
      img("photo", "Foto del autor"),
      t("photoAlt", "Texto alternativo de la foto"),
      rt("body", "Biografía"),
    ],
  },
  {
    key: "page.books",
    label: "Página: Libros",
    group: "Páginas",
    path: "/libros",
    fields: [
      t("title", "Título", { required: true }),
      rt("body", "Texto de presentación"),
      t("chooseTitle", "Título de «Elige tu mitología»"),
    ],
  },
  {
    key: "page.characters",
    label: "Página: Personajes",
    group: "Páginas",
    path: "/personajes",
    fields: [t("title", "Título", { required: true }), t("subtitle", "Subtítulo")],
  },
  {
    key: "page.news",
    label: "Página: Noticias",
    group: "Páginas",
    path: "/noticias",
    fields: [t("title", "Título", { required: true }), t("subtitle", "Subtítulo")],
  },
  {
    key: "site.header",
    label: "Cabecera y menú",
    group: "Sitio",
    path: "/",
    fields: [
      t("logo", "Texto del logo", { required: true }),
      {
        name: "navItems",
        label: "Enlaces del menú",
        type: "list",
        maxItems: 8,
        itemFields: [
          t("label", "Texto", { required: true, max: 30 }),
          { name: "href", label: "Enlace", type: "link", required: true, hint: "Por ejemplo /autor" },
        ],
      },
    ],
  },
  {
    key: "site.footer",
    label: "Pie de página",
    group: "Sitio",
    path: "/",
    fields: [
      t("title", "Nombre", { required: true }),
      t("copyrightHolder", "Titular del copyright"),
      t("rights", "Texto de derechos"),
      t("tagline", "Frase final"),
    ],
  },
  {
    key: "site.theme",
    label: "Imágenes del mapa y del tema",
    group: "Sitio",
    path: "/",
    fields: [
      img("mapLight", "Mapa (tema claro)"),
      img("mapDark", "Mapa (tema oscuro)"),
      img("boatLight", "Barco (tema claro)"),
      img("boatDark", "Barco (tema oscuro)"),
      img("markerLight", "Marcador de puerto (tema claro)"),
      img("markerDark", "Marcador de puerto (tema oscuro)"),
      img("badgeLight", "Insignia del selector de tema (claro)"),
      img("badgeDark", "Insignia del selector de tema (oscuro)"),
    ],
  },
];

export const BLOCK_MAP: Record<string, BlockDef> = Object.fromEntries(BLOCKS.map((b) => [b.key, b]));

/* ─────────────────────────── Colecciones ─────────────────────────── */

export const COLLECTIONS: CollectionDef[] = [
  {
    name: "mythologies",
    label: "Mitologías",
    singular: "mitología",
    titleField: "name",
    subtitleField: "status",
    sortable: true,
    publishable: false,
    path: "/libros",
    fields: [
      t("name", "Nombre", { required: true, max: 60 }),
      { name: "slug", label: "Dirección (slug)", type: "slug", hint: "Va en la URL: /libros/<slug>" },
      t("emoji", "Emoji", { max: 8 }),
      {
        name: "status",
        label: "Estado",
        type: "select",
        options: [
          { value: "available", label: "Disponible" },
          { value: "coming_soon", label: "Próximamente" },
        ],
      },
      t("badge", "Etiqueta (badge)"),
      t("pageTitle", "Título de su página"),
      ta("pageSubtitle", "Subtítulo de su página", { max: 300 }),
    ],
  },
  {
    name: "books",
    label: "Libros",
    singular: "libro",
    titleField: "title",
    subtitleField: "author",
    sortable: true,
    publishable: true,
    path: "/libros",
    fields: [
      t("title", "Título", { required: true }),
      t("author", "Autor"),
      { name: "mythologyId", label: "Mitología", type: "select", optionsFrom: "mythologies", numeric: true },
      img("coverUrl", "Portada", { required: true }),
      t("coverAlt", "Texto alternativo de la portada"),
      t("badge", "Etiqueta (badge)"),
      rt("descriptionHtml", "Descripción"),
      { name: "amazonUrl", label: "Enlace de compra (Amazon)", type: "link", hint: "URL https completa" },
      { name: "chapterPdfUrl", label: "PDF del capítulo de prueba", type: "file" },
      t("chapterPdfFilename", "Nombre del archivo al descargar", { hint: "Por ejemplo: Mi libro - capítulo.pdf" }),
      { name: "published", label: "Publicado", type: "boolean", defaultValue: true },
    ],
  },
  {
    name: "characters",
    label: "Personajes",
    singular: "personaje",
    titleField: "name",
    subtitleField: "role",
    sortable: true,
    publishable: false,
    path: "/personajes",
    fields: [
      t("name", "Nombre", { required: true, max: 60 }),
      t("role", "Rol"),
      t("emoji", "Emoji", { max: 8 }),
      img("imageUrl", "Imagen (opcional)"),
      { name: "traits", label: "Rasgos", type: "tags", hint: "Escribe un rasgo y pulsa Intro" },
      ta("description", "Descripción"),
      { name: "featuredOnHome", label: "Mostrar en la home", type: "boolean" },
    ],
  },
  {
    name: "news",
    label: "Noticias",
    singular: "noticia",
    titleField: "title",
    subtitleField: "date",
    sortable: false,
    publishable: true,
    path: "/noticias",
    fields: [
      t("title", "Título", { required: true }),
      { name: "slug", label: "Dirección (slug)", type: "slug", hint: "Va en la URL: /noticias/<slug>" },
      t("category", "Categoría", { max: 40 }),
      {
        name: "color",
        label: "Color",
        type: "select",
        options: Object.entries(NEWS_COLORS).map(([value, c]) => ({ value, label: c.label })),
      },
      { name: "date", label: "Fecha", type: "date" },
      ta("excerpt", "Extracto", { max: 600 }),
      rt("bodyHtml", "Texto de la noticia"),
      img("imageUrl", "Imagen (opcional)", { hint: "Si no hay imagen se usa el emoji sobre el degradado" }),
      t("emoji", "Emoji", { max: 8 }),
      { name: "published", label: "Publicada", type: "boolean", defaultValue: true },
    ],
  },
  {
    name: "curiosities",
    label: "Curiosidades",
    singular: "curiosidad",
    titleField: "title",
    subtitleField: "theme",
    sortable: true,
    publishable: false,
    path: "/",
    fields: [
      {
        name: "theme",
        label: "Tema",
        type: "select",
        options: [
          { value: "greek", label: "Griego" },
          { value: "norse", label: "Nórdico" },
        ],
      },
      t("emoji", "Emoji", { max: 8 }),
      t("title", "Título", { required: true, max: 80 }),
      ta("fact", "Dato", { required: true, max: 600 }),
    ],
  },
];

export const COLLECTION_MAP = Object.fromEntries(COLLECTIONS.map((c) => [c.name, c])) as Record<
  CollectionName,
  CollectionDef
>;

export function isCollectionName(value: string): value is CollectionName {
  return value in COLLECTION_MAP;
}
