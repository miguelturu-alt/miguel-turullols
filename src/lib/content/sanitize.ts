import sanitizeHtml from "sanitize-html";

/**
 * Deja solo el HTML que produce el editor: párrafos, negrita, cursiva, títulos H2/H3,
 * listas, enlaces y saltos de línea. Los enlaces solo pueden ser https o rutas del sitio.
 */
export function sanitizeRichText(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["p", "strong", "em", "h2", "h3", "ul", "ol", "li", "a", "br"],
    allowedAttributes: { a: ["href", "target", "rel"] },
    allowedSchemes: ["https"],
    allowProtocolRelative: false,
    disallowedTagsMode: "discard",
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ?? "";
        const external = /^https:/i.test(href);
        const attributes: Record<string, string> = external
          ? { href, target: "_blank", rel: "noopener noreferrer" }
          : { href };
        return { tagName, attribs: attributes };
      },
    },
  }).trim();
}
