import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "mt_session";
/** Cookie pista (no httpOnly, sin datos): evita consultar la sesión a los visitantes. */
export const HINT_COOKIE = "mt_admin";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 días

export interface SessionPayload {
  userId: number;
  email: string;
}

function secretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("AUTH_SECRET no está definido o es demasiado corto.");
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ email: payload.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(payload.userId))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secretKey());
}

/** Devuelve la sesión si el token es válido y no ha caducado; si no, null. */
export async function verifySessionToken(
  token: string | undefined | null,
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    const userId = Number(payload.sub);
    if (!Number.isInteger(userId) || typeof payload.email !== "string") return null;
    return { userId, email: payload.email };
  } catch {
    return null;
  }
}
