import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: [".env.development.local", ".env.local"], quiet: true });

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    // La conexión sin pool es la recomendada para migraciones.
    url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? "",
  },
});
