import "server-only";
import { cookies } from "next/headers";
import {
  HINT_COOKIE,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  verifySessionToken,
  type SessionPayload,
} from "./token";

const isProd = process.env.NODE_ENV === "production";

/** Sesión del superadmin actual, o null si no hay una válida. */
export async function getAdmin(): Promise<SessionPayload | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

/** Debe llamarse al inicio de toda operación de escritura. Lanza si no hay sesión. */
export async function requireAdmin(): Promise<SessionPayload> {
  const admin = await getAdmin();
  if (!admin) throw new Error("No autorizado.");
  return admin;
}

export async function startSession(payload: SessionPayload): Promise<void> {
  const store = await cookies();
  const token = await createSessionToken(payload);
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  store.set(HINT_COOKIE, "1", {
    httpOnly: false,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(HINT_COOKIE);
}
