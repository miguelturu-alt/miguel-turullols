"use client";

import { useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui";
import { safeSrc } from "@/lib/content/image";

// Loaded dynamically to avoid SSR — hCaptcha needs the browser
const HCaptcha = dynamic(() => import("@hcaptcha/react-hcaptcha"), { ssr: false });

const SITE_KEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY ?? "";


// ─────────────────────────────────────────────────────────────────────────────
// Feature flag — flip to `true` once the email backend (Resend + custom domain)
// is live to gate the download behind the name/email/message + captcha form.
// While `false`, the button downloads the PDF directly with no form.
// The whole <ChapterForm /> machinery below is kept ready for that switch.
// ─────────────────────────────────────────────────────────────────────────────
const REQUIRE_FORM = false;

function triggerDownload(pdfUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = safeSrc(pdfUrl);
  link.download = filename;
  link.click();
}

const inputCls = `
  w-full px-4 py-3 rounded-xl text-sm
  bg-white dark:bg-night-700
  border border-parchment-700 dark:border-night-600
  text-parchment-900 dark:text-night-100
  placeholder:text-parchment-400 dark:placeholder:text-night-500
  focus:border-myth-400 dark:focus:border-night-400
  focus:ring-2 focus:ring-myth-400/20 dark:focus:ring-night-400/20
  transition-colors outline-none
`.trim();

const labelCls =
  "block text-sm font-semibold text-parchment-800 dark:text-night-200 mb-1.5";

type Status = "idle" | "sending" | "sent" | "error";

function DownloadIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  );
}

interface PdfProps {
  pdfUrl: string;
  filename: string;
}

function ChapterForm({ onClose, pdfUrl, filename }: { onClose: () => void } & PdfProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaKey, setCaptchaKey] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!captchaToken) {
      setErrorMsg("Completa la verificación de seguridad antes de continuar.");
      return;
    }

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      captchaToken,
    };

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/chapter-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setErrorMsg(json.error ?? "Ha ocurrido un error. Inténtalo de nuevo.");
        setStatus("error");
        setCaptchaKey((k) => k + 1);
        setCaptchaToken(null);
        return;
      }
      setStatus("sent");
      // Trigger the PDF download after successful submission
      triggerDownload(pdfUrl, filename);
    } catch {
      setErrorMsg("Error de red. Comprueba tu conexión e inténtalo de nuevo.");
      setStatus("error");
      setCaptchaKey((k) => k + 1);
      setCaptchaToken(null);
    }
  }

  if (status === "sent") {
    return (
      <div className="text-center py-6 space-y-4">
        <div className="w-16 h-16 rounded-full bg-forest-100 dark:bg-forest-900/30 flex items-center justify-center mx-auto">
          <svg
            className="w-8 h-8 text-forest-600 dark:text-forest-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold text-myth-700 dark:text-night-300">
          ¡La descarga ha comenzado!
        </h3>
        <p className="text-sm text-parchment-700 dark:text-night-300">
          Tu capítulo de prueba está descargándose. Esperamos que disfrutes la historia.
        </p>
        <button
          onClick={onClose}
          className="mt-2 px-6 py-2 rounded-xl text-sm font-semibold
            text-myth-600 dark:text-night-400
            hover:underline transition-colors"
        >
          Cerrar
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <p className="text-sm text-parchment-700 dark:text-night-300 leading-relaxed">
        Déjanos tus datos y la descarga empezará automáticamente.
        Sin suscripciones, sin compromisos.
      </p>

      {/* Name */}
      <div>
        <label htmlFor="chapter-name" className={labelCls}>
          Nombre <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="chapter-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Tu nombre"
          className={inputCls}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="chapter-email" className={labelCls}>
          Correo electrónico <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="chapter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="correo@ejemplo.com"
          className={inputCls}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="chapter-message" className={labelCls}>
          ¿Por qué te interesa el libro? <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="chapter-message"
          name="message"
          required
          rows={3}
          placeholder="Cuéntanos brevemente…"
          className={`${inputCls} resize-none`}
        />
      </div>

      {/* hCaptcha */}
      <div className="flex justify-center">
        <HCaptcha
          key={captchaKey}
          sitekey={SITE_KEY}
          onVerify={(token) => setCaptchaToken(token)}
          onExpire={() => setCaptchaToken(null)}
          theme="light"
        />
      </div>

      {/* Error message */}
      {status === "error" && errorMsg && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400 font-medium">
          {errorMsg}
        </p>
      )}
      {!captchaToken && status === "idle" && (
        <p className="text-xs text-parchment-500 dark:text-night-500 text-center">
          Completa la verificación de seguridad para continuar.
        </p>
      )}

      <Button
        variant={status === "sending" ? "disabled" : "primary"}
        disabled={status === "sending"}
        icon={<DownloadIcon />}
        className="w-full justify-center py-4"
        aria-busy={status === "sending"}
      >
        {status === "sending" ? "Procesando…" : "Descargar capítulo gratis"}
      </Button>
    </form>
  );
}

export function ChapterDownloadButton({ pdfUrl, filename }: PdfProps) {
  const [open, setOpen] = useState(false);

  const button = (
    <Button
      variant="secondary"
      icon={<DownloadIcon />}
      onClick={() => (REQUIRE_FORM ? setOpen(true) : triggerDownload(pdfUrl, filename))}
    >
      Descarga un capítulo gratis
    </Button>
  );

  // Direct-download mode: no form, no modal.
  if (!REQUIRE_FORM) return button;

  // Gated mode: open the form inside a modal.
  return (
    <>
      {button}
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Descarga el primer capítulo"
      >
        <ChapterForm onClose={() => setOpen(false)} pdfUrl={pdfUrl} filename={filename} />
      </Modal>
    </>
  );
}
