"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  COLLECTION_MAP,
  emptyRecord,
  type CollectionName,
  type FieldOption,
} from "@/lib/content/fields";
import { createItem, deleteItem, moveItem, updateItem } from "@/lib/content/actions";
import type { AdminItem } from "@/lib/content/admin-queries";
import { ContentForm } from "./ContentForm";
import type { Values } from "./FieldInput";
import { dangerBtnCls, primaryBtnCls, secondaryBtnCls } from "./styles";

type Editing = { id: number | null; values: Values } | null;

/** Lista de una colección con crear, editar, borrar (con confirmación) y reordenar. */
export function CollectionManager({
  collection,
  items,
  externalOptions,
  onDirtyChange,
  onChanged,
}: {
  collection: CollectionName;
  items: AdminItem[];
  externalOptions?: Record<string, FieldOption[]>;
  onDirtyChange?: (dirty: boolean) => void;
  /** Se llama tras crear, editar, borrar o reordenar (para que quien muestra la lista la recargue). */
  onChanged?: () => void;
}) {
  const def = COLLECTION_MAP[collection];
  const router = useRouter();
  const [editing, setEditing] = useState<Editing>(null);
  const [notice, setNotice] = useState("");
  const [pending, startTransition] = useTransition();

  const themeLabel = (v: string) => (v === "greek" ? "Griego" : v === "norse" ? "Nórdico" : v);
  const statusLabel = (v: string) => (v === "available" ? "Disponible" : v === "coming_soon" ? "Próximamente" : v);

  function run(task: () => Promise<{ ok: boolean; error?: string }>, success: string) {
    setNotice("");
    startTransition(async () => {
      const result = await task();
      if (!result.ok) {
        setNotice(result.error ?? "No se ha podido completar la acción.");
        return;
      }
      setNotice(success);
      router.refresh();
      onChanged?.();
    });
  }

  function remove(item: AdminItem) {
    if (!window.confirm(`¿Borrar «${item.title}»? Esta acción no se puede deshacer.`)) return;
    run(() => deleteItem(collection, item.id), "Borrado.");
  }

  function close() {
    setEditing(null);
    onDirtyChange?.(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={primaryBtnCls}
          onClick={() => {
            setNotice("");
            setEditing({ id: null, values: emptyRecord(def.fields) });
          }}
        >
          + Añadir {def.singular}
        </button>
        {notice && (
          <p role="status" className="text-sm font-semibold text-parchment-800 dark:text-night-200">
            {notice}
          </p>
        )}
      </div>

      {editing && (
        <div className="p-5 rounded-2xl bg-white dark:bg-night-900 ring-1 ring-parchment-200 dark:ring-night-700">
          <h2 className="font-display text-lg font-bold text-myth-700 dark:text-night-200 mb-4">
            {editing.id === null ? `Añadir ${def.singular}` : `Editar ${def.singular}`}
          </h2>
          <ContentForm
            key={editing.id ?? "new"}
            fields={def.fields}
            initial={editing.values}
            autoSlug={editing.id === null}
            externalOptions={externalOptions}
            onDirtyChange={onDirtyChange}
            onSubmit={(values) =>
              editing.id === null ? createItem(collection, values) : updateItem(collection, editing.id, values)
            }
            onSaved={() => {
              setNotice("Guardado. Los cambios ya se ven en la web.");
              close();
              router.refresh();
              onChanged?.();
            }}
            onCancel={close}
          />
        </div>
      )}

      {items.length === 0 ? (
        <p className="text-sm text-parchment-700 dark:text-night-300">Todavía no hay ninguna {def.singular}.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-white dark:bg-night-900 ring-1 ring-parchment-200 dark:ring-night-700"
            >
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-parchment-900 dark:text-night-100 truncate">{item.title || "(sin título)"}</p>
                <p className="text-xs text-parchment-600 dark:text-night-400">
                  {def.subtitleField === "theme"
                    ? themeLabel(item.subtitle)
                    : def.subtitleField === "status"
                      ? statusLabel(item.subtitle)
                      : item.subtitle}
                  {item.published === false && (
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">Borrador</span>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {def.sortable && (
                  <>
                    <button type="button" className={secondaryBtnCls} disabled={pending || i === 0} aria-label={`Subir ${item.title}`} onClick={() => run(() => moveItem(collection, item.id, "up"), "Orden actualizado.")}>↑</button>
                    <button type="button" className={secondaryBtnCls} disabled={pending || i === items.length - 1} aria-label={`Bajar ${item.title}`} onClick={() => run(() => moveItem(collection, item.id, "down"), "Orden actualizado.")}>↓</button>
                  </>
                )}
                <button type="button" className={secondaryBtnCls} disabled={pending} onClick={() => { setNotice(""); setEditing({ id: item.id, values: item.values }); }}>
                  Editar
                </button>
                <button type="button" className={dangerBtnCls} disabled={pending} onClick={() => remove(item)}>
                  Borrar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
