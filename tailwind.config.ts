import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vibrant Dark Mode Palette
        gray: {
          50: "#0A0A0A", // Main background (Deep Black)
          100: "#121212", // Card background (Slightly lighter black)
          200: "#1E1E1E", // Secondary background
          300: "#2D2D2D", // Borders/Strokes
          400: "#7A7A7A", // Subtext
          500: "#A0A0A0", // Secondary text
          900: "#FFFFFF", // Main Text (White)
          950: "#FAFAFA", // Headings (Bright White)
        },
        // Accent colors
        accent: {
          primary: "#CCFF00", // Lime Green (Action buttons, highlights)
          secondary: "#8A5EFF", // Vibrant Purple (Gradients, secondary actions)
          chill: "#5E81FF",
          party: "#CCFF00", // Replaced Party with Lime
          "hip-hop": "#FFD039",
          "lo-fi": "#8A5EFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      fontSize: {
        h1: ["64px", { lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.02em" }],
        h2: ["40px", { lineHeight: "1.2", fontWeight: "700", letterSpacing: "-0.01em" }],
        h3: ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        body: ["16px", { lineHeight: "1.5", fontWeight: "400" }],
      },
      boxShadow: {
        "04": "0 4px 12px rgba(0, 0, 0, 0.5)",
        "card": "0 8px 32px rgba(0, 0, 0, 0.4)",
        "glow": "0 0 20px rgba(204, 255, 0, 0.3)",
      },
      borderRadius: {
        card: "16px",
        pill: "9999px",
      },
    },
  },
  plugins: [],
};
export default config;

