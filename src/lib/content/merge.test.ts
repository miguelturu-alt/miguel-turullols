import { describe, expect, it } from "vitest";
import { BLOCK_DEFAULTS } from "./defaults";
import { mergeBlock } from "./merge";

describe("mergeBlock", () => {
  it("usa los valores por defecto cuando no hay nada guardado", () => {
    expect(mergeBlock("home.hero", undefined)).toEqual(BLOCK_DEFAULTS["home.hero"]);
  });
  it("conserva lo guardado y rellena los campos que faltan", () => {
    const r = mergeBlock("home.hero", { line1: "Nuevo" });
    expect(r.line1).toBe("Nuevo");
    expect(r.line2).toBe(BLOCK_DEFAULTS["home.hero"].line2);
    expect(r.cta1).toBe(BLOCK_DEFAULTS["home.hero"].cta1);
  });
  it("conserva una cadena vacía guardada a propósito", () => {
    expect(mergeBlock("home.hero", { subtitle: "" }).subtitle).toBe("");
  });
  it("ignora valores de tipo incorrecto", () => {
    const r = mergeBlock("site.header", { logo: 42, navItems: "no" });
    expect(r.logo).toBe(BLOCK_DEFAULTS["site.header"].logo);
    expect(r.navItems).toEqual(BLOCK_DEFAULTS["site.header"].navItems);
  });
  it("acepta una lista guardada, aunque esté vacía", () => {
    expect(mergeBlock("site.header", { navItems: [] }).navItems).toEqual([]);
  });
});
