"use client";

import { useAdmin, type DrawerSection } from "./AdminContext";

/**
 * Lápiz de edición. No pinta nada (y no añade nada al DOM) salvo para el superadmin con el modo
 * edición activo. Colócalo dentro de un contenedor `relative`; `className` fija su posición.
 */
export function EditButton({
  title,
  sections,
  className = "absolute top-3 right-3",
}: {
  title: string;
  sections: DrawerSection[];
  className?: string;
}) {
  const { isAdmin, editMode, openDrawer } = useAdmin();
  if (!isAdmin || !editMode) return null;

  return (
    <button
      type="button"
      data-admin-ui
      onClick={() => openDrawer({ title, sections })}
      aria-label={`Editar: ${title}`}
      title={`Editar: ${title}`}
      className={`${className} z-30 grid place-items-center w-9 h-9 rounded-full shadow-lg
        bg-amber-400 text-night-950 hover:bg-amber-300 ring-2 ring-white/80
        transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-night-950`}
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.9 3.5a2.1 2.1 0 013 3L7.5 18.9 3 20l1.1-4.5L16.9 3.5z" />
      </svg>
    </button>
  );
}
