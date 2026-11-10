import "./env";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { getDb } from "../src/db";
import { adminUsers } from "../src/db/schema";

// Uso: npm run admin:create -- <email> <contraseña>
async function main() {
  const [emailArg, password] = process.argv.slice(2);
  const email = emailArg?.trim().toLowerCase();
  if (!email || !email.includes("@") || !password) {
    console.error("Uso: npm run admin:create -- <email> <contraseña>");
    process.exit(1);
  }
  if (password.length < 10) {
    console.error("La contraseña debe tener al menos 10 caracteres.");
    process.exit(1);
  }

  const db = getDb();
  const passwordHash = await bcrypt.hash(password, 12);
  const [existing] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  if (existing) {
    await db.update(adminUsers).set({ passwordHash }).where(eq(adminUsers.id, existing.id));
    console.log(`Contraseña actualizada para ${email}.`);
  } else {
    await db.insert(adminUsers).values({ email, passwordHash });
    console.log(`Superadmin creado: ${email}.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
