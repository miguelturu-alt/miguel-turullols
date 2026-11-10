import { beforeEach, describe, expect, it, vi } from "vitest";

const getDb = vi.fn(() => {
  throw new Error("La base de datos no debe tocarse sin sesión");
});
const requireAdmin = vi.fn();

vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getDb }));
vi.mock("@/lib/auth/guard", () => ({ requireAdmin }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn(), updateTag: vi.fn(), unstable_cache: (fn: unknown) => fn }));
vi.mock("./blob", () => ({ deleteBlobs: vi.fn() }));

const { saveBlock, createItem, updateItem, deleteItem, moveItem } = await import("./actions");

describe("acciones de escritura sin sesión", () => {
  beforeEach(() => {
    getDb.mockClear();
    requireAdmin.mockRejectedValue(new Error("No autorizado."));
  });

  it("todas se rechazan y no tocan la base de datos", async () => {
    const results = await Promise.all([
      saveBlock("home.hero", {}),
      createItem("news", {}),
      updateItem("news", 1, {}),
      deleteItem("news", 1),
      moveItem("characters", 1, "up"),
    ]);
    for (const r of results) {
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error).toMatch(/sesión/);
    }
    expect(getDb).not.toHaveBeenCalled();
  });
});

describe("acciones con sesión y datos no válidos", () => {
  beforeEach(() => {
    getDb.mockClear();
    requireAdmin.mockResolvedValue({ userId: 1, email: "a@b.es" });
  });

  it("rechazan bloques y colecciones desconocidos", async () => {
    expect(await saveBlock("no.existe", {})).toEqual({ ok: false, error: "Bloque desconocido." });
    expect(await createItem("nada", {})).toEqual({ ok: false, error: "Colección desconocida." });
    expect(getDb).not.toHaveBeenCalled();
  });

  it("rechazan datos que no pasan la validación sin tocar la base de datos", async () => {
    const r = await saveBlock("home.hero", { line1: "" });
    expect(r.ok).toBe(false);
    expect(getDb).not.toHaveBeenCalled();
  });

  it("no permiten reordenar colecciones sin orden manual", async () => {
    const r = await moveItem("news", 1, "up");
    expect(r.ok).toBe(false);
  });
});
