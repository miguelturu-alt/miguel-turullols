"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BLOCK_MAP } from "@/lib/content/fields";
import { saveBlock } from "@/lib/content/actions";
import { ContentForm } from "./ContentForm";
import type { Values } from "./FieldInput";

/** Formulario de un bloque de contenido (textos de una página, menú, footer, tema…). */
export function BlockForm({
  blockKey,
  initial,
  onSaved,
  onDirtyChange,
  onCancel,
}: {
  blockKey: string;
  initial: Values;
  onSaved?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  onCancel?: () => void;
}) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const def = BLOCK_MAP[blockKey];
  if (!def) return <p>Bloque desconocido.</p>;

  return (
    <div className="space-y-4">
      <ContentForm
        fields={def.fields}
        initial={initial}
        onSubmit={(values) => saveBlock(blockKey, values)}
        onDirtyChange={(d) => {
          if (d) setSaved(false);
          onDirtyChange?.(d);
        }}
        onCancel={onCancel}
        onSaved={() => {
          setSaved(true);
          router.refresh();
          onSaved?.();
        }}
      />
      {saved && (
        <p role="status" className="text-sm font-semibold text-forest-700 dark:text-forest-300">
          Guardado. Los cambios ya se ven en la web.
        </p>
      )}
    </div>
  );
}
