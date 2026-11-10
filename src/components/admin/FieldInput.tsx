"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { FieldDef, FieldOption } from "@/lib/content/fields";
import { emptyRecord } from "@/lib/content/fields";
import { UploadField } from "./UploadField";
import { hintCls, inputCls, labelCls, secondaryBtnCls } from "./styles";

// El editor de texto enriquecido solo se descarga cuando hace falta.
const RichTextEditor = dynamic(() => import("./RichTextEditor"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[10rem] rounded-xl border border-parchment-300 dark:border-night-600 animate-pulse" />
  ),
});

export type Values = Record<string, unknown>;

interface Props {
  field: FieldDef;
  value: unknown;
  onChange: (value: unknown) => void;
  /** Prefijo para los ids (varios formularios pueden convivir en la página). */
  idPrefix: string;
  /** Opciones para los select que las reciben de fuera (p. ej. mitologías). */
  externalOptions?: Record<string, FieldOption[]>;
}

export function FieldInput({ field, value, onChange, idPrefix, externalOptions }: Props) {
  const id = `${idPrefix}-${field.name}`;
  const label = (
    <label htmlFor={id} className={labelCls}>
      {field.label}
      {field.required || field.type === "slug" ? <span aria-hidden="true" className="text-red-500"> *</span> : null}
    </label>
  );
  const hint = field.hint ? <p className={hintCls}>{field.hint}</p> : null;
  const str = typeof value === "string" ? value : value == null ? "" : String(value);

  switch (field.type) {
    case "text":
    case "slug":
    case "link":
      return (
        <div>
          {label}
          <input
            id={id}
            type="text"
            value={str}
            maxLength={field.max ?? (field.type === "link" ? 1000 : 300)}
            onChange={(e) => onChange(e.target.value)}
            className={inputCls}
            autoComplete="off"
            spellCheck={field.type === "text"}
          />
          {hint}
        </div>
      );

    case "textarea":
      return (
        <div>
          {label}
          <textarea
            id={id}
            rows={4}
            value={str}
            maxLength={field.max ?? 3000}
            onChange={(e) => onChange(e.target.value)}
            className={`${inputCls} resize-y`}
          />
          {hint}
        </div>
      );

    case "richtext":
      return (
        <div>
          {label}
          <RichTextEditor id={id} value={str} onChange={onChange} />
          {hint}
        </div>
      );

    case "image":
    case "file":
      return (
        <div>
          {label}
          <UploadField id={id} kind={field.type} value={str} onChange={onChange} />
          {hint}
        </div>
      );

    case "date":
      return (
        <div>
          {label}
          <input id={id} type="date" value={str} onChange={(e) => onChange(e.target.value)} className={inputCls} />
          {hint}
        </div>
      );

    case "boolean":
      return (
        <div className="flex items-center gap-3">
          <input
            id={id}
            type="checkbox"
            checked={value === true}
            onChange={(e) => onChange(e.target.checked)}
            className="h-5 w-5 rounded border-parchment-400 text-myth-600 focus:ring-myth-500"
          />
          <label htmlFor={id} className="text-sm font-semibold text-parchment-800 dark:text-night-200">
            {field.label}
          </label>
        </div>
      );

    case "select": {
      const options = field.optionsFrom ? (externalOptions?.[field.optionsFrom] ?? []) : (field.options ?? []);
      return (
        <div>
          {label}
          <select id={id} value={str} onChange={(e) => onChange(e.target.value)} className={inputCls}>
            {field.numeric && str === "" && <option value="">Elige una opción…</option>}
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {hint}
        </div>
      );
    }

    case "tags":
      return (
        <div>
          {label}
          <TagsInput id={id} value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} />
          {hint}
        </div>
      );

    case "list":
      return (
        <fieldset className="space-y-3">
          <legend className={labelCls}>{field.label}</legend>
          <ListInput
            field={field}
            value={Array.isArray(value) ? (value as Values[]) : []}
            onChange={onChange}
            idPrefix={id}
            externalOptions={externalOptions}
          />
          {hint}
        </fieldset>
      );
  }
}

function TagsInput({ id, value, onChange }: { id: string; value: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState("");

  function commit() {
    const tag = draft.trim();
    if (tag && !value.includes(tag) && value.length < 20) onChange([...value, tag]);
    setDraft("");
  }

  return (
    <div>
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-1.5 mb-2" aria-label="Rasgos añadidos">
          {value.map((t) => (
            <li key={t} className="inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 rounded-full text-xs font-medium bg-myth-100 text-myth-700 dark:bg-night-700 dark:text-night-200">
              {t}
              <button
                type="button"
                onClick={() => onChange(value.filter((x) => x !== t))}
                aria-label={`Quitar ${t}`}
                className="w-5 h-5 rounded-full hover:bg-black/10"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        id={id}
        type="text"
        value={draft}
        maxLength={60}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            commit();
          }
        }}
        onBlur={commit}
        placeholder="Escribe y pulsa Intro"
        className={inputCls}
      />
    </div>
  );
}

function ListInput({
  field,
  value,
  onChange,
  idPrefix,
  externalOptions,
}: {
  field: FieldDef;
  value: Values[];
  onChange: (v: Values[]) => void;
  idPrefix: string;
  externalOptions?: Record<string, FieldOption[]>;
}) {
  const itemFields = field.itemFields ?? [];
  const max = field.maxItems ?? 30;
  const update = (i: number, name: string, v: unknown) =>
    onChange(value.map((row, idx) => (idx === i ? { ...row, [name]: v } : row)));
  const move = (i: number, to: number) => {
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    [next[i], next[to]] = [next[to], next[i]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {value.map((row, i) => (
        <div key={i} className="p-3 rounded-xl space-y-3 bg-parchment-50 dark:bg-night-900 ring-1 ring-parchment-200 dark:ring-night-700">
          {itemFields.map((f) => (
            <FieldInput
              key={f.name}
              field={f}
              value={row[f.name]}
              onChange={(v) => update(i, f.name, v)}
              idPrefix={`${idPrefix}-${i}`}
              externalOptions={externalOptions}
            />
          ))}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={secondaryBtnCls} onClick={() => move(i, i - 1)} disabled={i === 0} aria-label="Subir">↑</button>
            <button type="button" className={secondaryBtnCls} onClick={() => move(i, i + 1)} disabled={i === value.length - 1} aria-label="Bajar">↓</button>
            <button type="button" className={secondaryBtnCls} onClick={() => onChange(value.filter((_, idx) => idx !== i))}>Quitar</button>
          </div>
        </div>
      ))}
      {value.length < max && (
        <button type="button" className={secondaryBtnCls} onClick={() => onChange([...value, emptyRecord(itemFields)])}>
          + Añadir
        </button>
      )}
    </div>
  );
}
