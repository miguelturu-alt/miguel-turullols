/** Clases compartidas por los formularios y botones del panel de administración. */

export const inputCls = `
  w-full px-4 py-2.5 rounded-xl text-sm
  bg-white dark:bg-night-800
  border border-parchment-300 dark:border-night-600
  text-parchment-900 dark:text-night-100
  placeholder:text-parchment-400 dark:placeholder:text-night-500
  focus:border-myth-400 dark:focus:border-night-400
  focus:ring-2 focus:ring-myth-400/20 dark:focus:ring-night-400/20
  transition-colors outline-none
`.trim().replace(/\s+/g, " ");

export const labelCls =
  "block text-sm font-semibold text-parchment-800 dark:text-night-200 mb-1.5";

export const hintCls = "mt-1 text-xs text-parchment-600 dark:text-night-400";

export const primaryBtnCls = `
  inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
  bg-myth-600 hover:bg-myth-700 text-white dark:bg-night-500 dark:hover:bg-night-400
  disabled:opacity-60 disabled:cursor-not-allowed transition-colors
`.trim().replace(/\s+/g, " ");

export const secondaryBtnCls = `
  inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
  bg-parchment-200 hover:bg-parchment-300 text-parchment-900
  dark:bg-night-700 dark:hover:bg-night-600 dark:text-night-100
  disabled:opacity-60 disabled:cursor-not-allowed transition-colors
`.trim().replace(/\s+/g, " ");

export const dangerBtnCls = `
  inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
  bg-red-600 hover:bg-red-700 text-white disabled:opacity-60 transition-colors
`.trim().replace(/\s+/g, " ");
