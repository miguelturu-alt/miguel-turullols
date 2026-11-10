"use client";

import { useRef, useState } from "react";
import { uploadPresigned } from "@vercel/blob/client";
import { secondaryBtnCls } from "./styles";

const MB = 1024 * 1024;
const RULES = {
  image: { accept: "image/jpeg,image/png,image/webp,image/avif", types: ["image/jpeg", "image/png", "image/webp", "image/avif"], max: 8 * MB, label: "JPG, PNG, WebP o AVIF, hasta 8 MB" },
  pdf: { accept: "application/pdf", types: ["application/pdf"], max: 25 * MB, label: "PDF, hasta 25 MB" },
} as const;

interface Props {
  id: string;
  kind: "image" | "file";
  value: string;
  onChange: (url: string) => void;
}

/** Sube un archivo directamente al almacén y devuelve su URL. Muestra vista previa de las imágenes. */
export function UploadField({ id, kind, value, onChange }: Props) {
  const rule = kind === "file" ? RULES.pdf : RULES.image;
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onPick(file: File | undefined) {
    if (!file) return;
    setError("");
    if (!(rule.types as readonly string[]).includes(file.type)) {
      setError(`Tipo de archivo no permitido (${rule.label}).`);
      return;
    }
    if (file.size > rule.max) {
      setError(`El archivo es demasiado grande (${rule.label}).`);
      return;
    }
    setBusy(true);
    try {
      const safeName = file.name.normalize("NFD").replace(/[^\w.\-]+/g, "-").replace(/-+/g, "-");
      const result = await uploadPresigned(`uploads/${safeName}`, file, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
        clientPayload: kind === "file" ? "pdf" : "image",
        multipart: file.size > 8 * MB,
      });
      onChange(result.url);
    } catch (err) {
      console.error(err);
      setError("No se ha podido subir el archivo. Inténtalo de nuevo.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      {value && kind === "image" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Vista previa" className="max-h-40 rounded-xl ring-1 ring-parchment-200 dark:ring-night-700 object-contain bg-parchment-100 dark:bg-night-800" />
      )}
      {value && kind === "file" && (
        <a href={value} target="_blank" rel="noopener noreferrer" className="block text-sm underline text-myth-600 dark:text-night-300 break-all">
          {decodeURI(value.split("/").pop() ?? value)}
        </a>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={rule.accept}
          className="sr-only"
          onChange={(e) => onPick(e.target.files?.[0])}
        />
        <label htmlFor={id} className={`${secondaryBtnCls} cursor-pointer ${busy ? "opacity-60 pointer-events-none" : ""}`}>
          {busy ? "Subiendo…" : value ? "Cambiar archivo" : "Subir archivo"}
        </label>
        {value && (
          <button type="button" onClick={() => onChange("")} className={secondaryBtnCls}>
            Quitar
          </button>
        )}
        <span className="text-xs text-parchment-600 dark:text-night-400">{rule.label}</span>
      </div>
      {error && <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
