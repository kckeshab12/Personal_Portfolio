/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class", // Important for toggling dark mode manually
  theme: {
    extend: {
      colors: {
        // Brand colors from home page CSS variables
        navy: "#0f172a",
        cyan: "#22c7d6",
        "cyan-strong": "#0ea5e9",
        violet: "#8b5cf6",
        amber: "#f59e0b",

        // Semantic colors
        background: "var(--background)",
        foreground: "var(--foreground)",
        panel: "var(--panel)",
        "panel-strong": "var(--panel-strong)",
        line: "var(--line)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        sm: "0 2px 8px rgba(15, 23, 42, 0.06)",
        md: "0 12px 24px rgba(15, 23, 42, 0.08)",
        lg: "0 24px 48px rgba(15, 23, 42, 0.1)",
        xl: "0 32px 64px rgba(15, 23, 42, 0.12)",
        glass: "0 18px 40px rgba(15, 23, 42, 0.08)",
        "glass-dark": "0 18px 40px rgba(0, 0, 0, 0.3)",
      },
      borderRadius: {
        btn: "14px",
        card: "20px",
        panel: "24px",
        pill: "999px",
      },
      spacing: {
        "section": "5rem",
        "container": "1200px",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-down": "slideDown 0.4s ease-out forwards",
        "scale-in": "scaleIn 0.3s ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
