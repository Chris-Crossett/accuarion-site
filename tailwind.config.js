/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Accuarion palette — deep obsidian + refined spectrum accents
        // Theme-aware: values live in CSS variables (src/index.css), dark by
        // default and swapped by html.light. Keep both themes in step there.
        obsidian: {
          900: "rgb(var(--c-bg) / <alpha-value>)",
          800: "rgb(var(--c-800) / <alpha-value>)",
          700: "rgb(var(--c-700) / <alpha-value>)",
          600: "rgb(var(--c-600) / <alpha-value>)",
        },
        // "white/…" is used site-wide for hairlines and washes; it means
        // "the contrast colour", which is near-black in light mode.
        white: "rgb(var(--c-contrast) / <alpha-value>)",
        emerald: { 300: "rgb(var(--c-emerald-300) / <alpha-value>)", 400: "rgb(var(--c-emerald-400) / <alpha-value>)" },
        sky: { 300: "rgb(var(--c-sky-300) / <alpha-value>)", 400: "rgb(var(--c-sky-400) / <alpha-value>)" },
        spectrum: {
          // Accent gradient stops
          100: "#E8F0FF",
          300: "#93B4FF",
          500: "#4F7DFF",
          700: "#2850E0",
        },
        amber: {
          accent: "rgb(var(--c-amber) / <alpha-value>)",
        },
        ink: {
          primary: "rgb(var(--c-ink-1) / <alpha-value>)",
          secondary: "rgb(var(--c-ink-2) / <alpha-value>)",
          tertiary: "rgb(var(--c-ink-3) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'tighter': '-0.025em',
      },
      animation: {
        'aurora': 'aurora 16s ease-in-out infinite',
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'ticker': 'ticker 40s linear infinite',
      },
      keyframes: {
        aurora: {
          '0%, 100%': { transform: 'translate(0%, 0%) rotate(0deg)', opacity: '0.55' },
          '33%': { transform: 'translate(12%, -8%) rotate(8deg)', opacity: '0.7' },
          '66%': { transform: 'translate(-8%, 10%) rotate(-6deg)', opacity: '0.5' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
