import { describe, expect, it } from "vitest";
import { BLOCK_MAP, COLLECTION_MAP, emptyRecord } from "./fields";
import { isUniqueViolation, prepareData, replacedFileUrls } from "./prepare";

describe("prepareData", () => {
  const fields = COLLECTION_MAP.news.fields;
  const base = { ...emptyRecord(fields), title: "T", slug: "t", date: "2026-01-01", color: "blue" };

  it("limpia scripts y enlaces javascript: del texto enriquecido", () => {
    const r = prepareData(fields, {
      ...base,
      bodyHtml: '<p>Hola</p><script>alert(1)</script><a href="javascript:alert(2)">x</a>',
    });
    expect(r.ok).toBe(true);
    if (r.ok) {
      const html = r.data.bodyHtml as string;
      expect(html).toContain("<p>Hola</p>");
      expect(html).not.toMatch(/script|alert|javascript/i);
    }
  });
  it("devuelve el primer mensaje de error de validación", () => {
    const r = prepareData(fields, { ...base, slug: "Mal Slug" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/Dirección/);
  });
  it("rechaza una imagen con URL peligrosa", () => {
    const r = prepareData(fields, { ...base, imageUrl: "javascript:alert(1)" });
    expect(r.ok).toBe(false);
  });
});

describe("replacedFileUrls", () => {
  const fields = BLOCK_MAP["site.theme"].fields;
  it("devuelve solo los archivos que cambian o desaparecen", () => {
    const before = { mapLight: "https://x.public.blob.vercel-storage.com/a.jpg", mapDark: "/maps/n.jpg" };
    expect(replacedFileUrls(fields, before, { mapLight: "https://x.public.blob.vercel-storage.com/b.jpg", mapDark: "/maps/n.jpg" })).toEqual([
      "https://x.public.blob.vercel-storage.com/a.jpg",
    ]);
    expect(replacedFileUrls(fields, before, { mapLight: before.mapLight, mapDark: before.mapDark })).toEqual([]);
  });
  it("al borrar un elemento devuelve todos sus archivos", () => {
    expect(replacedFileUrls(fields, { mapLight: "/a.jpg", mapDark: "/b.jpg" }, null)).toEqual(["/a.jpg", "/b.jpg"]);
  });
  it("no devuelve nada si no había versión anterior", () => {
    expect(replacedFileUrls(fields, undefined, { mapLight: "/a.jpg" })).toEqual([]);
  });
});

describe("isUniqueViolation", () => {
  it("detecta el código 23505, también dentro de cause", () => {
    expect(isUniqueViolation({ code: "23505" })).toBe(true);
    expect(isUniqueViolation({ message: "wrap", cause: { code: "23505" } })).toBe(true);
    expect(isUniqueViolation({ code: "42P01" })).toBe(false);
    expect(isUniqueViolation(new Error("x"))).toBe(false);
    expect(isUniqueViolation(null)).toBe(false);
  });
});
