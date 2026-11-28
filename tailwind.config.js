/** @type {import('tailwindcss').Config} */
export default {
  // Theme is driven by a `dark` class on <html> so the choice can be toggled in
  // the UI and persisted, instead of only following the OS preference.
  darkMode: "class",
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      // Semantic colours resolved from CSS variables (see index.css) so the same
      // utility names work in both themes via `dark:` variants.
      colors: {
        page: "rgb(var(--zl-page) / <alpha-value>)",
        surface: "rgb(var(--zl-surface) / <alpha-value>)",
        raised: "rgb(var(--zl-raised) / <alpha-value>)",
        line: "rgb(var(--zl-line) / <alpha-value>)",
        "line-2": "rgb(var(--zl-line-2) / <alpha-value>)",
        ink: "rgb(var(--zl-ink) / <alpha-value>)",
        body: "rgb(var(--zl-body) / <alpha-value>)",
        muted: "rgb(var(--zl-muted) / <alpha-value>)",
        faint: "rgb(var(--zl-faint) / <alpha-value>)",
      },
    },
  },
  plugins: [],
}
