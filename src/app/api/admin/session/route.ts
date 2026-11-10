import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth/guard";

/** Indica si hay una sesión de superadmin válida. Solo se consulta si existe la cookie pista. */
export async function GET() {
  const admin = await getAdmin();
  return NextResponse.json({ admin: Boolean(admin) }, { headers: { "Cache-Control": "no-store" } });
}
