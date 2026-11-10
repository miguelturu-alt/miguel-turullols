"use client";

import { useId, useRef, useState, useTransition, type FormEvent } from "react";
import type { FieldDef, FieldOption } from "@/lib/content/fields";
import type { ActionResult } from "@/lib/content/actions";
import { FieldInput, type Values } from "./FieldInput";
import { primaryBtnCls, secondaryBtnCls } from "./styles";

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

interface Props {
  fields: FieldDef[];
  initial: Values;
  /** Guarda los datos (server action ya enlazada al bloque o a la colección). */
  onSubmit: (values: Values) => Promise<ActionResult>;
  /** Se llama tras un guardado correcto. */
  onSaved?: (result: Extract<ActionResult, { ok: true }>) => void;
  onCancel?: () => void;
  /** Avisa de si hay cambios sin guardar (para pedir confirmación al cerrar). */
  onDirtyChange?: (dirty: boolean) => void;
  submitLabel?: string;
  externalOptions?: Record<string, FieldOption[]>;
  /** En un elemento nuevo, el slug se rellena solo a partir del título. */
  autoSlug?: boolean;
}

/** Formulario generado a partir del registro de campos. Sirve igual en el panel y en el modo edición. */
export function ContentForm({
  fields,
  initial,
  onSubmit,
  onSaved,
  onCancel,
  onDirtyChange,
  submitLabel = "Guardar",
  externalOptions,
  autoSlug = false,
}: Props) {
  const idPrefix = useId().replace(/:/g, "");
  const [values, setValues] = useState<Values>(initial);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const slugTouched = useRef(!autoSlug);
  const dirty = useRef(false);

  const titleField = fields.find((f) => f.name === "title" || f.name === "name")?.name;

  function change(name: string, value: unknown) {
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      if (autoSlug && name === titleField && !slugTouched.current && fields.some((f) => f.name === "slug")) {
        next.slug = slugify(String(value));
      }
      return next;
    });
    if (name === "slug") slugTouched.current = true;
    if (!dirty.current) {
      dirty.current = true;
      onDirtyChange?.(true);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    startTransition(async () => {
      const result = await onSubmit(values);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      dirty.current = false;
      onDirtyChange?.(false);
      onSaved?.(result);
    });
  }

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {fields.map((f) => (
        <FieldInput
          key={f.name}
          field={f}
          value={values[f.name]}
          onChange={(v) => change(f.name, v)}
          idPrefix={idPrefix}
          externalOptions={externalOptions}
        />
      ))}

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" disabled={pending} className={primaryBtnCls}>
          {pending ? "Guardando…" : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={pending} className={secondaryBtnCls}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
