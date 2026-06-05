"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    // Focus the panel for keyboard users
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto
          bg-parchment-50 dark:bg-night-900
          rounded-2xl shadow-2xl
          ring-1 ring-parchment-200/60 dark:ring-night-700/60
          p-8 outline-none
          animate-slide-up"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <h2
            id="modal-title"
            className="font-display text-2xl font-bold text-myth-700 dark:text-night-300 pr-4"
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg flex-shrink-0
              text-parchment-600 dark:text-night-400
              hover:bg-parchment-100 dark:hover:bg-night-800
              transition-colors"
            aria-label="Cerrar ventana"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {children}
      </div>
    </div>,
    document.body
  );
}
