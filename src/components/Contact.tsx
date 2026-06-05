"use client";

import { useSectionInView } from "@/hooks/useSectionInView";
import { useState, type FormEvent } from "react";
import dynamic from "next/dynamic";

// hCaptcha needs the browser — load dynamically
const HCaptcha = dynamic(() => import("@hcaptcha/react-hcaptcha"), { ssr: false });

const SITE_KEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY ?? "";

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

// ─── Contact form ─────────────────────────────────────────────────────────────
function ContactForm() {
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
      const res = await fetch("/api/contact", {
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
    } catch {
      setErrorMsg("Error de red. Comprueba tu conexión e inténtalo de nuevo.");
      setStatus("error");
      setCaptchaKey((k) => k + 1);
      setCaptchaToken(null);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
      aria-label="Formulario de contacto"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="contact-name" className={labelCls}>
            Nombre <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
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
          <label htmlFor="contact-email" className={labelCls}>
            Correo electrónico <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="correo@ejemplo.com"
            className={inputCls}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className={labelCls}>
          Mensaje <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Cuéntame lo que quieras…"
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

      {/* Error */}
      {status === "error" && errorMsg && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400 font-medium">
          {errorMsg}
        </p>
      )}

      {/* Success */}
      {status === "sent" ? (
        <div
          role="status"
          className="flex items-center gap-3 px-5 py-4 rounded-xl
            bg-forest-100 dark:bg-forest-900/30
            text-forest-700 dark:text-forest-300 text-sm font-medium"
        >
          <svg
            className="w-5 h-5 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          ¡Mensaje enviado! Te responderé lo antes posible.
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl
            text-base font-semibold text-white
            bg-myth-500 dark:bg-night-500
            hover:bg-myth-600 dark:hover:bg-night-600
            disabled:opacity-60 disabled:cursor-not-allowed
            transition-colors shadow-lg"
          aria-busy={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <svg
                className="w-5 h-5 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              Enviando…
            </>
          ) : (
            <>
              Enviar mensaje
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </>
          )}
        </button>
      )}
    </form>
  );
}

// ─── Main Contact section ─────────────────────────────────────────────────────
export function Contact() {
  const [ref, isInView] = useSectionInView({ threshold: 0.05 });

  return (
    <section
      id="contacto"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 sm:py-32 px-4
        bg-parchment-50 dark:bg-night-950 transition-colors duration-300"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isInView ? "animate-slide-up" : "opacity-0"}`}>
          <span className="text-4xl mb-4 block" aria-hidden="true">✉️</span>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
              text-myth-700 dark:text-night-300"
          >
            Contacto
          </h2>
          <p className="mt-4 text-lg text-parchment-700 dark:text-night-300 max-w-2xl mx-auto">
            ¿Tienes una pregunta, una idea o simplemente quieres saludar? Este formulario
            es para eso: consultas generales, feedback sobre los libros, propuestas de
            colaboración, charlas o cualquier cosa que se te ocurra.
          </p>
        </div>

        {/* Grid: form + info card */}
        <div
          className={`grid lg:grid-cols-5 gap-8 ${isInView ? "animate-slide-up" : "opacity-0"}`}
          style={{ animationDelay: "100ms" }}
        >
          {/* Contact form */}
          <div
            className="lg:col-span-3 p-8 rounded-2xl
              bg-white dark:bg-night-800
              shadow-lg ring-1 ring-parchment-200/60 dark:ring-night-700/60"
          >
            <ContactForm />
          </div>

          {/* Right column: info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* What to use this form for */}
            <div
              className="rounded-2xl overflow-hidden p-8
                bg-gradient-to-br from-myth-500 to-myth-700
                dark:from-night-600 dark:to-night-800
                text-white"
            >
              <div className="text-4xl mb-4" aria-hidden="true">💬</div>
              <h3 className="font-display text-xl font-bold mb-3">
                ¿Para qué sirve este formulario?
              </h3>
              <ul className="space-y-2 text-white/90 text-sm leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5" aria-hidden="true">📚</span>
                  Preguntas sobre los libros o los personajes
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5" aria-hidden="true">🎤</span>
                  Propuestas para eventos, charlas o talleres
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5" aria-hidden="true">🤝</span>
                  Colaboraciones y proyectos editoriales
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5" aria-hidden="true">💡</span>
                  Feedback, ideas o simplemente un saludo
                </li>
              </ul>
            </div>

            {/* Social / info card */}
            <div
              className="p-6 rounded-2xl
                bg-white dark:bg-night-800
                shadow-md ring-1 ring-parchment-200/60 dark:ring-night-700/60"
            >
              <h3 className="font-display text-lg font-bold text-myth-700 dark:text-night-200 mb-4">
                También puedes encontrarme en…
              </h3>
              <ul className="space-y-3 text-sm text-parchment-700 dark:text-night-300">
                <li className="flex items-center gap-3">
                  <span className="text-xl" aria-hidden="true">📧</span>
                  <a
                    href="mailto:hola@miguelturullols.com"
                    className="hover:text-myth-500 dark:hover:text-night-400 transition-colors"
                  >
                    hola@miguelturullols.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-xl" aria-hidden="true">📍</span>
                  <span>Pamplona, Navarra</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
