/**
 * Pinta HTML de texto enriquecido. El HTML se sanea en el servidor al guardarlo
 * (lib/content/sanitize.ts), y los valores iniciales son de confianza.
 */
export function RichText({ html, className = "" }: { html: string; className?: string }) {
  if (!html) return null;
  return <div className={`rich-text ${className}`.trim()} dangerouslySetInnerHTML={{ __html: html }} />;
}
