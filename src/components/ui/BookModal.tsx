"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback, type ReactNode } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { createPortal } from "react-dom";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { canOptimize } from "@/lib/content/image";

export interface BookData {
  id: string;
  title: string;
  author: string;
  imageSrc: string;
  imageAlt: string;
  badge: string;
  description: ReactNode;
  amazonUrl?: string;
  /** Optional slot — pass a custom download button/action (e.g. ChapterDownloadButton). */
  downloadButton?: ReactNode;
}

interface BookModalProps {
  book: BookData | null;
  onClose: () => void;
}

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);
  return isMobile;
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const desktopVariants = {
  hidden: { opacity: 0, scale: 0.88, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", damping: 22, stiffness: 350, mass: 0.8 },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 6,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

const sheetVariants = {
  hidden: { y: "100%" },
  visible: {
    y: 0,
    transition: { type: "spring", damping: 28, stiffness: 280 },
  },
  exit: {
    y: "100%",
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const CartIcon = (
  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

const CloseIcon = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const closeButtonCls =
  "p-2 rounded-xl text-parchment-500 dark:text-night-500 hover:bg-parchment-100 dark:hover:bg-night-800 transition-colors";

export function BookModal({ book, onClose }: BookModalProps) {
  const isMobile = useIsMobile();
  const panelRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Use a ref so the keyboard handler always sees the latest value without
  // re-registering on every lightboxOpen toggle.
  const lightboxOpenRef = useRef(lightboxOpen);
  lightboxOpenRef.current = lightboxOpen;

  const handleClose = useCallback(() => {
    setLightboxOpen(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!book) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (lightboxOpenRef.current) {
        setLightboxOpen(false);
      } else {
        handleClose();
      }
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [book, handleClose]);

  useEffect(() => {
    if (book) panelRef.current?.focus();
  }, [book]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 80 || info.velocity.y > 400) handleClose();
  };

  if (typeof document === "undefined" || !book) return null;

  const amazonBtn = book.amazonUrl ? (
    <Button variant="primary" href={book.amazonUrl} external icon={CartIcon} size="sm">
      Comprar en Amazon
    </Button>
  ) : null;

  const ctaRow = (fullWidth = false) => (
    <div className={`flex flex-col gap-3 ${fullWidth ? "" : "sm:flex-row flex-wrap"}`}>
      {book.downloadButton ?? null}
      {amazonBtn}
    </div>
  );

  // Shared clickable cover thumbnail
  const CoverButton = ({ width, className = "" }: { width: number; className?: string }) => (
    <button
      type="button"
      onClick={() => setLightboxOpen(true)}
      aria-label="Ver portada a tamaño completo"
      className={[
        "shrink-0 rounded-xl overflow-hidden",
        "shadow-md ring-1 ring-black/10 dark:ring-white/10",
        "hover:ring-2 hover:ring-myth-400 dark:hover:ring-night-400",
        "hover:shadow-lg transition-all cursor-zoom-in",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-myth-500",
        className,
      ].join(" ")}
    >
      <Image
        src={book.imageSrc}
        unoptimized={!canOptimize(book.imageSrc)}
        alt={book.imageAlt}
        width={width}
        height={Math.round(width * 1.5)}
        className="w-full h-auto object-cover block"
        sizes={`${width}px`}
        priority
      />
    </button>
  );

  return createPortal(
    <AnimatePresence>
      {book && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm"
            onClick={handleClose}
            aria-hidden="true"
          />

          {isMobile ? (
            /* ── MOBILE: bottom sheet ── */
            <motion.div
              key="sheet"
              ref={panelRef}
              tabIndex={-1}
              variants={sheetVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
              className="fixed bottom-0 left-0 right-0 z-50
                flex flex-col max-h-[88svh] outline-none
                bg-parchment-50 dark:bg-night-900
                rounded-t-3xl shadow-2xl
                ring-1 ring-black/5 dark:ring-white/5"
              role="dialog"
              aria-modal="true"
              aria-labelledby="book-modal-title"
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1 shrink-0 select-none">
                <div className="w-10 h-1 rounded-full bg-parchment-300 dark:bg-night-600" />
              </div>

              {/* Header row */}
              <div className="flex items-start gap-3 px-5 pt-2 pb-4 shrink-0">
                <CoverButton width={56} />
                <div className="flex-1 min-w-0 pt-0.5">
                  <Badge className="mb-1.5">{book.badge}</Badge>
                  <h2
                    id="book-modal-title"
                    className="font-display text-lg font-bold leading-tight text-myth-700 dark:text-night-200"
                  >
                    {book.title}
                  </h2>
                  <p className="text-xs text-parchment-600 dark:text-night-400 mt-0.5">
                    por {book.author}
                  </p>
                </div>
                <button onClick={handleClose} className={closeButtonCls} aria-label="Cerrar">
                  {CloseIcon}
                </button>
              </div>

              <div className="h-px bg-parchment-200 dark:bg-night-700 mx-5 shrink-0" />

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto px-5 py-4 text-sm leading-relaxed text-parchment-800 dark:text-night-200">
                {book.description}
              </div>

              {/* CTA */}
              <div className="px-5 pt-3 pb-7 shrink-0 border-t border-parchment-200 dark:border-night-700">
                {ctaRow(true)}
              </div>
            </motion.div>
          ) : (
            /* ── DESKTOP: centered modal, cover inside ── */
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
              <motion.div
                key="modal"
                ref={panelRef}
                tabIndex={-1}
                variants={desktopVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative pointer-events-auto w-full max-w-2xl
                  flex flex-col max-h-[85vh] outline-none
                  bg-parchment-50 dark:bg-night-900
                  rounded-2xl shadow-2xl overflow-hidden
                  ring-1 ring-black/5 dark:ring-white/5"
                role="dialog"
                aria-modal="true"
                aria-labelledby="book-modal-title"
              >
                {/* Close button */}
                <button
                  onClick={handleClose}
                  className={`${closeButtonCls} absolute top-3 right-3 z-10`}
                  aria-label="Cerrar"
                >
                  {CloseIcon}
                </button>

                {/* Header: cover thumbnail + title block */}
                <div className="flex items-start gap-5 px-6 pt-6 pb-5 pr-14 shrink-0">
                  <CoverButton width={112} />
                  <div className="flex-1 min-w-0 pt-1">
                    <Badge className="mb-3">{book.badge}</Badge>
                    <h2
                      id="book-modal-title"
                      className="font-display text-2xl font-bold leading-snug text-myth-700 dark:text-night-200"
                    >
                      {book.title}
                    </h2>
                    <p className="text-sm text-parchment-600 dark:text-night-400 mt-1">
                      por {book.author}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-parchment-200 dark:bg-night-700 mx-6 shrink-0" />

                {/* Scrollable description */}
                <div className="flex-1 overflow-y-auto px-6 py-4 text-sm leading-relaxed text-parchment-800 dark:text-night-200">
                  {book.description}
                </div>

                {/* CTA buttons */}
                <div className="px-6 pt-3 pb-5 shrink-0 border-t border-parchment-200 dark:border-night-700">
                  {ctaRow(false)}
                </div>
              </motion.div>
            </div>
          )}

          {/* ── Lightbox ── */}
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                key="lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/90"
                onClick={() => setLightboxOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label={`Portada: ${book.imageAlt}`}
              >
                {/* Prevent click-through on the image container */}
                <div
                  className="relative max-w-[280px] sm:max-w-xs w-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close button above image */}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Cerrar imagen"
                    className="absolute -top-11 right-0 p-2 rounded-xl
                      text-white/70 hover:text-white
                      hover:bg-white/10 transition-colors"
                  >
                    {CloseIcon}
                  </button>

                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ type: "spring", damping: 24, stiffness: 300 }}
                  >
                    <Image
                      src={book.imageSrc}
                      unoptimized={!canOptimize(book.imageSrc)}
                      alt={book.imageAlt}
                      width={400}
                      height={600}
                      className="w-full h-auto rounded-2xl shadow-2xl ring-1 ring-white/10"
                      sizes="(max-width: 640px) 85vw, 320px"
                      priority
                    />
                  </motion.div>

                  <p className="mt-3 text-center text-white/50 text-xs">
                    Toca fuera para cerrar
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
