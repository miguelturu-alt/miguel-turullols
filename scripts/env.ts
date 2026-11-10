// Carga las variables de entorno locales antes que cualquier otro import.
import { config } from "dotenv";

config({ path: [".env.development.local", ".env.local"], quiet: true });
