"use client";

import { useSectionInView } from "@/hooks/useSectionInView";
import { useState, type FormEvent } from "react";

// ─── Downloads ────────────────────────────────────────────────────────────────
function Downloads() {
  return (
    <div
      id="descargas"
      className="rounded-2xl overflow-hidden
        bg-gradient-to-br from-myth-500 to-myth-700
        dark:from-night-600 dark:to-night-800
        p-8 text-white"
    >
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="text-6xl flex-shrink-0" aria-hidden="true">📖</div>
        <div className="text-center sm:text-left flex-1">
          <h3 className="font-display text-2xl font-bold mb-2">
            Descarga un capítulo de prueba
          </h3>
          <p className="text-white/90 mb-4 leading-relaxed">
            ¿Quieres saber si la aventura de Odiseo y Mareticles te va a enganchar?
            Descárgate gratis el primer capítulo y compruébalo tú mismo.
          </p>
          <a
            href="/downloads/capitulo-prueba.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
              bg-white text-myth-700 dark:text-night-800 font-semibold text-sm
              hover:bg-parchment-100 transition-colors shadow-lg
              focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2
              focus-visible:ring-offset-myth-600"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Descargar capítulo gratis (PDF)
          </a>
          <p className="mt-3 text-xs text-white/60">
            * El archivo estará disponible próximamente
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Contact form ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // TODO: Connect to a form backend (Resend, Formspree, Netlify Forms, etc.)
    // Simulate success for now
    setTimeout(() => setStatus("sent"), 1200);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
      aria-label="Formulario de contacto"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-parchment-800 dark:text-night-200 mb-1.5"
          >
            Nombre <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Tu nombre"
            className="w-full px-4 py-3 rounded-xl text-sm
              bg-white dark:bg-night-700
              border border-parchment-700 dark:border-night-600
              text-parchment-900 dark:text-night-100
              placeholder:text-parchment-400 dark:placeholder:text-night-500
              focus:border-myth-400 dark:focus:border-night-400
              focus:ring-2 focus:ring-myth-400/20 dark:focus:ring-night-400/20
              transition-colors outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-parchment-800 dark:text-night-200 mb-1.5"
          >
            Correo electrónico <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="correo@ejemplo.com"
            className="w-full px-4 py-3 rounded-xl text-sm
              bg-white dark:bg-night-700
              border border-parchment-700 dark:border-night-600
              text-parchment-900 dark:text-night-100
              placeholder:text-parchment-400 dark:placeholder:text-night-500
              focus:border-myth-400 dark:focus:border-night-400
              focus:ring-2 focus:ring-myth-400/20 dark:focus:ring-night-400/20
              transition-colors outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-parchment-800 dark:text-night-200 mb-1.5"
        >
          Mensaje <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Cuéntame lo que quieras…"
          className="w-full px-4 py-3 rounded-xl text-sm resize-none
            bg-white dark:bg-night-700
            border border-parchment-700 dark:border-night-600
            text-parchment-900 dark:text-night-100
            placeholder:text-parchment-400 dark:placeholder:text-night-500
            focus:border-myth-400 dark:focus:border-night-400
            focus:ring-2 focus:ring-myth-400/20 dark:focus:ring-night-400/20
            transition-colors outline-none"
        />
      </div>

      {status === "sent" ? (
        <div
          role="status"
          className="flex items-center gap-3 px-5 py-4 rounded-xl
            bg-forest-100 dark:bg-forest-900/30
            text-forest-700 dark:text-forest-300 text-sm font-medium"
        >
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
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
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              Enviando…
            </>
          ) : (
            <>
              Enviar mensaje
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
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
        <div
          className={`text-center mb-16 ${isInView ? "animate-slide-up" : "opacity-0"}`}
        >
          <span className="text-4xl mb-4 block" aria-hidden="true">✉️</span>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold
              text-myth-700 dark:text-night-300"
          >
            Contacto
          </h2>
          <p className="mt-4 text-lg text-parchment-700 dark:text-night-300 max-w-2xl mx-auto">
            ¿Tienes algo que contarme? ¿Quieres organizar un evento o una charla?
            Escríbeme, que yo siempre tengo confianza.
          </p>
        </div>

        {/* Grid: form + downloads */}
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

          {/* Right column: downloads + social */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Downloads />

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
