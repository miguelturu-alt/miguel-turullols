import { describe, expect, it } from "vitest";
import { sanitizeRichText } from "./sanitize";

describe("sanitizeRichText", () => {
  it("conserva el formato permitido", () => {
    const html = "<h2>T</h2><p>Hola <strong>mundo</strong> <em>x</em><br></p><ul><li>a</li></ul>";
    expect(sanitizeRichText(html)).toBe("<h2>T</h2><p>Hola <strong>mundo</strong> <em>x</em><br /></p><ul><li>a</li></ul>");
  });
  it("elimina scripts completos", () => {
    const out = sanitizeRichText('<p>ok</p><script>alert("x")</script>');
    expect(out).toBe("<p>ok</p>");
    expect(out).not.toContain("alert");
  });
  it("elimina manejadores de eventos y etiquetas no permitidas", () => {
    const out = sanitizeRichText('<p onclick="x()">a</p><img src="x" onerror="y()"><iframe src="https://e.com"></iframe>');
    expect(out).toBe("<p>a</p>");
  });
  it("elimina enlaces javascript: y data:", () => {
    expect(sanitizeRichText('<a href="javascript:alert(1)">x</a>')).not.toContain("javascript");
    expect(sanitizeRichText('<a href="data:text/html;base64,AAAA">x</a>')).not.toContain("data:");
  });
  it("deja los enlaces https con rel seguro y los relativos tal cual", () => {
    expect(sanitizeRichText('<a href="https://e.com/a">x</a>')).toBe(
      '<a href="https://e.com/a" target="_blank" rel="noopener noreferrer">x</a>',
    );
    expect(sanitizeRichText('<a href="/libros">x</a>')).toBe('<a href="/libros">x</a>');
  });
  it("no deja pasar http ni mailto", () => {
    expect(sanitizeRichText('<a href="http://e.com">x</a>')).not.toContain("http://");
    expect(sanitizeRichText('<a href="mailto:a@b.es">x</a>')).not.toContain("mailto");
  });
});
