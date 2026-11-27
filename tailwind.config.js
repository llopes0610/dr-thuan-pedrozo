/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1200px" },
    },
    extend: {
      // Valores literais (espelham src/styles/tokens.css) para suportar opacidade: bg-ink/90, text-text/80...
      colors: {
        ink: "#0a0b0d",
        grafite: "#0f1114",
        "grafite-light": "#16191e",
        surface: "#1b1f25",
        line: "rgba(255, 255, 255, 0.08)",
        text: "#ecebe7",
        "text-muted": "#a7a6a1",
        gold: "#c9a55a",
        "gold-soft": "#dcc189",
        "gold-muted": "#8a7240",
        whats: "#25d366",
        "whats-dark": "#1ebe5a",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        soft: "var(--radius-soft)",
        medium: "var(--radius-medium)",
        card: "var(--radius-card)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        gold: "var(--shadow-gold)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "none" },
        },
        "whats-ring": {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s cubic-bezier(.2,.7,.2,1) both",
        "whats-ring": "whats-ring 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
