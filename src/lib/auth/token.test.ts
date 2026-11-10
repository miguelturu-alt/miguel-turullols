import { beforeAll, describe, expect, it } from "vitest";
import { SignJWT } from "jose";
import { createSessionToken, verifySessionToken } from "./token";

beforeAll(() => {
  process.env.AUTH_SECRET = "secreto-de-prueba-suficientemente-largo";
});

describe("sesión del superadmin", () => {
  it("acepta un token recién creado", async () => {
    const token = await createSessionToken({ userId: 7, email: "a@b.es" });
    expect(await verifySessionToken(token)).toEqual({ userId: 7, email: "a@b.es" });
  });

  it("rechaza un token manipulado", async () => {
    const token = await createSessionToken({ userId: 7, email: "a@b.es" });
    const tampered = token.slice(0, -3) + (token.endsWith("aaa") ? "bbb" : "aaa");
    expect(await verifySessionToken(tampered)).toBeNull();
  });

  it("rechaza un token firmado con otro secreto", async () => {
    const forged = await new SignJWT({ email: "a@b.es" })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject("1")
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode("otro-secreto-completamente-distinto"));
    expect(await verifySessionToken(forged)).toBeNull();
  });

  it("rechaza un token caducado", async () => {
    const expired = await new SignJWT({ email: "a@b.es" })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject("1")
      .setIssuedAt(Math.floor(Date.now() / 1000) - 3600)
      .setExpirationTime(Math.floor(Date.now() / 1000) - 60)
      .sign(new TextEncoder().encode(process.env.AUTH_SECRET!));
    expect(await verifySessionToken(expired)).toBeNull();
  });

  it("rechaza valores vacíos", async () => {
    expect(await verifySessionToken(undefined)).toBeNull();
    expect(await verifySessionToken("")).toBeNull();
    expect(await verifySessionToken("no-es-un-jwt")).toBeNull();
  });
});
