"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/** Qué se edita en un panel: un bloque de textos, una lista completa o un único elemento. */
export type DrawerSection = { label: string } & (
  | { kind: "block"; key: string }
  | { kind: "collection"; name: string }
  | { kind: "item"; collection: string; id: number }
);

export interface DrawerSpec {
  title: string;
  sections: DrawerSection[];
}

interface AdminContextValue {
  isAdmin: boolean;
  editMode: boolean;
  setEditMode: (value: boolean) => void;
  drawer: DrawerSpec | null;
  drawerOpen: boolean;
  openDrawer: (spec: DrawerSpec) => void;
  closeDrawer: () => void;
}

const noop = () => {};
const AdminContext = createContext<AdminContextValue>({
  isAdmin: false,
  editMode: false,
  setEditMode: noop,
  drawer: null,
  drawerOpen: false,
  openDrawer: noop,
  closeDrawer: noop,
});

export const useAdmin = () => useContext(AdminContext);

// Las herramientas de edición solo se descargan cuando hay una sesión de superadmin.
const AdminBar = dynamic(() => import("./AdminBar"), { ssr: false });
const EditDrawer = dynamic(() => import("./EditDrawer"), { ssr: false });

const HINT_COOKIE = "mt_admin";
const STORAGE_KEY = "mt_edit_mode";

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [editMode, setEditModeState] = useState(false);
  const [drawer, setDrawer] = useState<DrawerSpec | null>(null);
  // Cada apertura usa una clave nueva: el panel empieza siempre en su primera pestaña y sin cambios.
  const [drawerId, setDrawerId] = useState(0);

  // Solo se pregunta al servidor si existe la cookie pista: los visitantes no hacen ninguna petición.
  useEffect(() => {
    if (!document.cookie.split("; ").some((c) => c === `${HINT_COOKIE}=1`)) return;
    let cancelled = false;
    fetch("/api/admin/session", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { admin: false }))
      .then((data: { admin: boolean }) => {
        if (cancelled) return;
        setIsAdmin(Boolean(data.admin));
        try {
          setEditModeState(Boolean(data.admin) && sessionStorage.getItem(STORAGE_KEY) === "1");
        } catch {
          /* sin almacenamiento: el modo edición empieza apagado */
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const setEditMode = useCallback((value: boolean) => {
    setEditModeState(value);
    if (!value) setDrawer(null);
    try {
      sessionStorage.setItem(STORAGE_KEY, value ? "1" : "0");
    } catch {
      /* ignorar */
    }
  }, []);

  const openDrawer = useCallback((spec: DrawerSpec) => {
    setDrawer(spec);
    setDrawerId((n) => n + 1);
  }, []);
  const closeDrawer = useCallback(() => setDrawer(null), []);

  const value = useMemo<AdminContextValue>(
    () => ({ isAdmin, editMode, setEditMode, drawer, drawerOpen: drawer !== null, openDrawer, closeDrawer }),
    [isAdmin, editMode, setEditMode, drawer, openDrawer, closeDrawer],
  );

  return (
    <AdminContext.Provider value={value}>
      {children}
      {isAdmin && <AdminBar />}
      {isAdmin && drawer && <EditDrawer key={drawerId} />}
    </AdminContext.Provider>
  );
}
