import "server-only";
import { del } from "@vercel/blob";

/** ¿Es una URL de un archivo subido a Vercel Blob? (Las de /public y Amazon no se tocan.) */
export function isBlobUrl(url: unknown): url is string {
  if (typeof url !== "string") return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.endsWith(".blob.vercel-storage.com");
  } catch {
    return false;
  }
}

/** Borra archivos subidos que ya no se usan. Un fallo aquí nunca debe impedir guardar. */
export async function deleteBlobs(urls: Array<string | null | undefined>): Promise<void> {
  const targets = [...new Set(urls.filter(isBlobUrl))];
  if (targets.length === 0) return;
  try {
    await del(targets);
  } catch (err) {
    console.error("No se pudieron borrar archivos del Blob:", err);
  }
}
