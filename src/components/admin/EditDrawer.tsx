"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FieldOption } from "@/lib/content/fields";
import { loadBlock, loadCollection, loadItem } from "@/lib/content/admin-actions";
import type { AdminItem } from "@/lib/content/admin-queries";
import { useAdmin, type DrawerSection } from "./AdminContext";
import { BlockForm } from "./BlockForm";
import { CollectionManager } from "./CollectionManager";
import { ItemForm } from "./ItemForm";

type Loaded =
  | { status: "loading" }
  | { status: "error" }
  | { status: "block"; data: Record<string, unknown> }
  | { status: "collection"; items: AdminItem[]; options: Record<string, FieldOption[]> }
  | { status: "item"; item: AdminItem; options: Record<string, FieldOption[]> };

function SectionBody({
  section,
  onDirtyChange,
  onClose,
}: {
  section: DrawerSection;
  onDirtyChange: (dirty: boolean) => void;
  onClose: () => void;
}) {
  const [loaded, setLoaded] = useState<Loaded>({ status: "loading" });
  // Se incrementa tras cada cambio en una lista: recarga los datos sin desmontar el formulario abierto.
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const run = async (): Promise<Loaded> => {
      if (section.kind === "block") {
        const data = await loadBlock(section.key);
        return data ? { status: "block", data } : { status: "error" };
      }
      if (section.kind === "collection") {
        const res = await loadCollection(section.name);
        return res ? { status: "collection", ...res } : { status: "error" };
      }
      const res = await loadItem(section.collection, section.id);
      return res ? { status: "item", ...res } : { status: "error" };
    };
    run()
      .then((r) => !cancelled && setLoaded(r))
      .catch(() => !cancelled && setLoaded({ status: "error" }));
    return () => {
      cancelled = true;
    };
  }, [section, reload]);

  if (loaded.status === "loading") {
    return <p className="text-sm text-parchment-700 dark:text-night-300">Cargando…</p>;
  }
  if (loaded.status === "error") {
    return (
      <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
        No se ha podido cargar. Puede que tu sesión haya caducado.
      </p>
    );
  }
  if (loaded.status === "block" && section.kind === "block") {
    return <BlockForm blockKey={section.key} initial={loaded.data} onDirtyChange={onDirtyChange} onSaved={onClose} />;
  }
  if (loaded.status === "collection" && section.kind === "collection") {
    return (
      <CollectionManager
        collection={section.name as never}
        items={loaded.items}
        externalOptions={loaded.options}
        onDirtyChange={onDirtyChange}
        onChanged={() => setReload((k) => k + 1)}
      />
    );
  }
  if (loaded.status === "item" && section.kind === "item") {
    return (
      <ItemForm
        collection={section.collection}
        item={loaded.item}
        options={loaded.options}
        onDirtyChange={onDirtyChange}
        onSaved={onClose}
        onCancel={onClose}
      />
    );
  }
  return null;
}

/** Panel lateral de edición. En móvil ocupa toda la pantalla; con «reducir movimiento», sin animación. */
export default function EditDrawer() {
  const { drawer, closeDrawer } = useAdmin();
  const [tab, setTab] = useState(0);
  const [entered, setEntered] = useState(false);
  const dirty = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const requestClose = useCallback(() => {
    if (dirty.current && !window.confirm("Tienes cambios sin guardar. ¿Cerrar y descartarlos?")) return;
    dirty.current = false;
    closeDrawer();
  }, [closeDrawer]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    panelRef.current?.focus();
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [requestClose]);

  if (!drawer) return null;
  const section = drawer.sections[Math.min(tab, drawer.sections.length - 1)];

  return (
    <div data-admin-ui className="fixed inset-0 z-[80]">
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 motion-reduce:transition-none ${
          entered ? "opacity-100" : "opacity-0"
        }`}
        onClick={requestClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-label={`Editar: ${drawer.title}`}
        className={`absolute inset-y-0 right-0 w-full sm:w-[34rem] max-w-full flex flex-col outline-none
          bg-parchment-50 dark:bg-night-900 text-parchment-900 dark:text-night-100 shadow-2xl
          transition-transform duration-200 ease-out motion-reduce:transition-none ${
            entered ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <header className="flex items-center justify-between gap-3 px-5 py-4 border-b border-parchment-200 dark:border-night-700">
          <h2 className="font-display text-lg font-bold text-myth-700 dark:text-night-200">{drawer.title}</h2>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Cerrar el panel de edición"
            className="p-2 rounded-xl hover:bg-parchment-200 dark:hover:bg-night-700 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        {drawer.sections.length > 1 && (
          <div role="tablist" className="flex gap-1 px-5 pt-3 border-b border-parchment-200 dark:border-night-700">
            {drawer.sections.map((s, i) => (
              <button
                key={s.label}
                role="tab"
                type="button"
                aria-selected={i === tab}
                onClick={() => {
                  if (i !== tab && dirty.current && !window.confirm("Tienes cambios sin guardar. ¿Cambiar de pestaña y descartarlos?")) return;
                  dirty.current = false;
                  setTab(i);
                }}
                className={`px-3 py-2 text-sm font-semibold rounded-t-lg border-b-2 -mb-px transition-colors ${
                  i === tab
                    ? "border-myth-600 text-myth-700 dark:border-night-300 dark:text-night-100"
                    : "border-transparent text-parchment-700 dark:text-night-400 hover:text-myth-700"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <SectionBody
            key={`${tab}-${JSON.stringify(section)}`}
            section={section}
            onDirtyChange={(d) => (dirty.current = d)}
            onClose={() => {
              dirty.current = false;
              closeDrawer();
            }}
          />
        </div>
      </div>
    </div>
  );
}
