import { and, eq, gt, lt, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { loginAttempts } from "@/db/schema";

export const MAX_FAILURES = 5;
export const WINDOW_MINUTES = 15;

/**
 * `attempts` cuenta los intentos de la ventana INCLUYENDO el actual (se registra antes de contar).
 * Así peticiones simultáneas no pueden saltarse el límite: cada una ve, al menos, a las anteriores.
 * Se permiten 5 intentos; el sexto se bloquea.
 */
export function shouldBlock(attempts: number): boolean {
  return attempts > MAX_FAILURES;
}

function windowStart(): Date {
  return new Date(Date.now() - WINDOW_MINUTES * 60_000);
}

/** Registra un intento de login (se borra si el login acaba bien). */
export async function recordAttempt(ip: string): Promise<void> {
  const db = getDb();
  await db.insert(loginAttempts).values({ ip });
  // Limpieza de registros antiguos (más de un día).
  await db.delete(loginAttempts).where(lt(loginAttempts.attemptedAt, new Date(Date.now() - 86_400_000)));
}

export async function countRecentAttempts(ip: string): Promise<number> {
  const rows = await getDb()
    .select({ n: sql<number>`count(*)::int` })
    .from(loginAttempts)
    .where(and(eq(loginAttempts.ip, ip), gt(loginAttempts.attemptedAt, windowStart())));
  return rows[0]?.n ?? 0;
}

export async function clearFailures(ip: string): Promise<void> {
  await getDb().delete(loginAttempts).where(eq(loginAttempts.ip, ip));
}
