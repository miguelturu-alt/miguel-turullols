"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getDb } from "@/db";
import { adminUsers } from "@/db/schema";
import { endSession, requireAdmin, startSession } from "./guard";
import { clearFailures, countRecentAttempts, recordAttempt, shouldBlock } from "./rate-limit";

export interface FormState {
  error?: string;
  ok?: boolean;
}

const GENERIC_ERROR = "Email o contraseña incorrectos.";
// Se compara contra un hash real aunque el usuario no exista, para que el tiempo de respuesta
// no delate si el email está registrado.
const DUMMY_HASH = bcrypt.hashSync("no-existe", 12);

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(1).max(200),
});

async function clientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  return (forwarded?.split(",")[0] ?? h.get("x-real-ip") ?? "desconocida").trim();
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  const ip = await clientIp();

  // Se registra el intento ANTES de contar, para que peticiones simultáneas no se salten el límite.
  await recordAttempt(ip);
  if (shouldBlock(await countRecentAttempts(ip))) {
    return { error: "Demasiados intentos fallidos. Espera 15 minutos antes de volver a intentarlo." };
  }
  if (!parsed.success) return { error: GENERIC_ERROR };

  const { email, password } = parsed.data;
  const [user] = await getDb().select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

  if (!user || !valid) return { error: GENERIC_ERROR };

  await clearFailures(ip);
  await startSession({ userId: user.id, email: user.email });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await endSession();
  redirect("/admin/login");
}

const passwordSchema = z
  .object({
    current: z.string().min(1, "Indica tu contraseña actual."),
    next: z.string().min(10, "La nueva contraseña debe tener al menos 10 caracteres.").max(200),
    confirm: z.string(),
  })
  .refine((v) => v.next === v.confirm, { message: "Las contraseñas nuevas no coinciden.", path: ["confirm"] });

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const parsed = passwordSchema.safeParse({
    current: formData.get("current"),
    next: formData.get("next"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Datos no válidos." };

  const db = getDb();
  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.id, admin.userId)).limit(1);
  if (!user || !(await bcrypt.compare(parsed.data.current, user.passwordHash))) {
    return { error: "La contraseña actual no es correcta." };
  }

  const passwordHash = await bcrypt.hash(parsed.data.next, 12);
  await db.update(adminUsers).set({ passwordHash }).where(eq(adminUsers.id, user.id));
  return { ok: true };
}
