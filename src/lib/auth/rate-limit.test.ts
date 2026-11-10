import { describe, expect, it } from "vitest";
import { MAX_FAILURES, shouldBlock } from "./rate-limit";

describe("límite de intentos de login", () => {
  it("permite 5 intentos (contando el actual) y bloquea el sexto", () => {
    expect(MAX_FAILURES).toBe(5);
    for (let n = 1; n <= 5; n++) expect(shouldBlock(n)).toBe(false);
    expect(shouldBlock(6)).toBe(true);
    expect(shouldBlock(40)).toBe(true);
  });
});
