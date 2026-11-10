"use client";

import { useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { COLLECTION_MAP, isCollectionName, type FieldOption } from "@/lib/content/fields";
import { updateItem } from "@/lib/content/actions";
import type { AdminItem } from "@/lib/content/admin-queries";
import { ContentForm } from "./ContentForm";

// Colecciones con página propia por slug: si cambia el slug, hay que ir a la nueva dirección.
const PAGE_PREFIX: Record<string, string> = { news: "/noticias", mythologies: "/libros" };

/** Formulario de un único elemento de una colección (p. ej. la noticia que se está leyendo). */
export function ItemForm({
  collection,
  item,
  options,
  onSaved,
  onDirtyChange,
  onCancel,
}: {
  collection: string;
  item: AdminItem;
  options?: Record<string, FieldOption[]>;
  onSaved?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  onCancel?: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const submittedSlug = useRef<unknown>(item.values.slug);
  if (!isCollectionName(collection)) return <p>Colección desconocida.</p>;
  const def = COLLECTION_MAP[collection];

  return (
    <ContentForm
      key={item.id}
      fields={def.fields}
      initial={item.values}
      externalOptions={options}
      onDirtyChange={onDirtyChange}
      onCancel={onCancel}
      onSubmit={(values) => {
        submittedSlug.current = values.slug;
        return updateItem(collection, item.id, values);
      }}
      onSaved={() => {
        onSaved?.();
        const prefix = PAGE_PREFIX[collection];
        const slug = submittedSlug.current;
        const onItsOwnPage = prefix && pathname.startsWith(`${prefix}/`);
        if (onItsOwnPage && typeof slug === "string" && slug && pathname !== `${prefix}/${slug}`) {
          router.replace(`${prefix}/${slug}`);
        } else {
          router.refresh();
        }
      }}
    />
  );
}
