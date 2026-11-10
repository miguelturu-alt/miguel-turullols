import { describe, expect, it } from "vitest";
import { BLOCK_MAP, COLLECTION_MAP, buildSchema, emptyRecord, isSafeUrl } from "./fields";

describe("isSafeUrl", () => {
  it("acepta vacío, rutas del sitio y https", () => {
    expect(isSafeUrl("")).toBe(true);
    expect(isSafeUrl("/images/a.png")).toBe(true);
    expect(isSafeUrl("/#libros")).toBe(true);
    expect(isSafeUrl("https://example.com/a.jpg")).toBe(true);
  });
  it("rechaza esquemas peligrosos y rutas con doble barra", () => {
    expect(isSafeUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeUrl("data:text/html;base64,AAAA")).toBe(false);
    expect(isSafeUrl("http://example.com")).toBe(false);
    expect(isSafeUrl("//evil.com/x")).toBe(false);
    expect(isSafeUrl("imagen.png")).toBe(false);
  });
});

describe("validación de bloques", () => {
  const hero = buildSchema(BLOCK_MAP["home.hero"].fields);
  const valid = {
    line1: "Miguel",
    line2: "Turullols",
    subtitle: "x",
    cta1: "a",
    cta2: "b",
    ctaChapter: "c",
    ctaBuy: "d",
  };

  it("acepta datos válidos y recorta espacios", () => {
    const r = hero.safeParse({ ...valid, line1: "  Miguel  " });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.line1).toBe("Miguel");
  });
  it("rechaza un campo obligatorio vacío", () => {
    expect(hero.safeParse({ ...valid, line1: "" }).success).toBe(false);
  });

  const theme = buildSchema(BLOCK_MAP["site.theme"].fields);
  it("rechaza una URL javascript: en un campo de imagen", () => {
    const base = emptyRecord(BLOCK_MAP["site.theme"].fields);
    expect(theme.safeParse({ ...base, mapLight: "/maps/greekMap.jpg" }).success).toBe(true);
    expect(theme.safeParse({ ...base, mapLight: "javascript:alert(1)" }).success).toBe(false);
  });

  const header = buildSchema(BLOCK_MAP["site.header"].fields);
  it("valida los elementos de una lista", () => {
    expect(header.safeParse({ logo: "L", navItems: [{ label: "Autor", href: "/autor" }] }).success).toBe(true);
    expect(header.safeParse({ logo: "L", navItems: [{ label: "", href: "/autor" }] }).success).toBe(false);
    expect(header.safeParse({ logo: "L", navItems: [{ label: "X", href: "javascript:1" }] }).success).toBe(false);
  });
});

describe("validación de colecciones", () => {
  const news = buildSchema(COLLECTION_MAP.news.fields);
  const base = {
    ...emptyRecord(COLLECTION_MAP.news.fields),
    title: "Hola",
    slug: "hola-mundo",
    date: "2026-03-14",
    color: "amber",
  };
  it("acepta una noticia válida", () => {
    expect(news.safeParse(base).success).toBe(true);
  });
  it("rechaza slugs con mayúsculas o espacios", () => {
    expect(news.safeParse({ ...base, slug: "Hola Mundo" }).success).toBe(false);
  });
  it("rechaza fechas mal formadas y colores fuera de la paleta", () => {
    expect(news.safeParse({ ...base, date: "14/03/2026" }).success).toBe(false);
    expect(news.safeParse({ ...base, color: "neon" }).success).toBe(false);
  });
  it("cada colección tiene su campo de título", () => {
    for (const c of Object.values(COLLECTION_MAP)) {
      expect(c.fields.some((f) => f.name === c.titleField)).toBe(true);
    }
  });
});
