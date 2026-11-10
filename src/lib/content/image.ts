/**
 * next/image solo optimiza rutas del propio sitio y los hosts permitidos en next.config.ts.
 * Para cualquier otra URL https (pegada a mano en un formulario) se desactiva la optimización
 * en lugar de dejar que la página falle.
 */
export function canOptimize(src: string): boolean {
  if (src.startsWith("/")) return true;
  try {
    const host = new URL(src).hostname;
    return host === "m.media-amazon.com" || host.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}

/** Codifica los espacios de rutas como «/images/Sobre el autor.png» sin doble codificar URLs ya válidas. */
export function safeSrc(src: string): string {
  return src.includes(" ") ? encodeURI(src) : src;
}
