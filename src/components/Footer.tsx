export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative py-12 px-4
        bg-parchment-100 dark:bg-night-900
        border-t border-parchment-200 dark:border-night-700
        transition-colors duration-300"
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-display text-xl font-bold text-myth-600 dark:text-night-300 mb-2">
          Miguel Turullols
        </p>
        <p className="text-sm text-parchment-700 dark:text-night-300">
          © {currentYear} Miguel Turullols. Todos los derechos reservados.
        </p>
        <p className="mt-2 text-xs text-parchment-700 dark:text-night-400">
          Hecho con ❤️ para los jóvenes lectores con ganas de explorar mundos increíbles
        </p>
      </div>
    </footer>
  );
}
