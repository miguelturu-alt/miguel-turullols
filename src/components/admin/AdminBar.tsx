"use client";

import Link from "next/link";
import { logout } from "@/lib/auth/actions";
import { useAdmin } from "./AdminContext";

/** Barra flotante (abajo a la izquierda, para no chocar con «volver arriba»): solo para el superadmin. */
export default function AdminBar() {
  const { editMode, setEditMode } = useAdmin();

  return (
    <div
      data-admin-ui
      className="fixed bottom-4 left-4 z-[70] flex items-center gap-1 pl-3 pr-1.5 py-1.5 rounded-full
        bg-night-900/95 text-white shadow-xl ring-1 ring-white/15 backdrop-blur text-xs font-semibold"
      role="region"
      aria-label="Herramientas de administración"
    >
      <button
        type="button"
        role="switch"
        aria-checked={editMode}
        onClick={() => setEditMode(!editMode)}
        className="flex items-center gap-2 pr-2 py-1 rounded-full focus-visible:outline-2 focus-visible:outline-white"
      >
        <span
          aria-hidden="true"
          className={`relative inline-block w-9 h-5 rounded-full transition-colors motion-reduce:transition-none ${
            editMode ? "bg-forest-500" : "bg-white/30"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform motion-reduce:transition-none ${
              editMode ? "translate-x-4" : ""
            }`}
          />
        </span>
        Modo edición
      </button>
      <Link href="/admin" className="px-3 py-1.5 rounded-full hover:bg-white/15 transition-colors">
        Panel
      </Link>
      <form action={logout}>
        <button type="submit" className="px-3 py-1.5 rounded-full hover:bg-white/15 transition-colors">
          Salir
        </button>
      </form>
    </div>
  );
}
