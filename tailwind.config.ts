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
        // Grayscale palette
        gray: {
          50: "#FFFFFF",
          100: "#FAFAFA",
          200: "#F5F5F5",
          300: "#DCDCDC",
          400: "#A1A1A1",
          900: "#1C1C1C",
          950: "#1A1A1A",
        },
        // Accent colors by genre
        accent: {
          chill: "#5E81FF",
          party: "#FF4D6D",
          "hip-hop": "#FFD039",
          "lo-fi": "#8A5EFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      fontSize: {
        h1: ["48px", { lineHeight: "1.2", fontWeight: "600" }],
        h2: ["32px", { lineHeight: "1.3", fontWeight: "600" }],
        h3: ["20px", { lineHeight: "1.4", fontWeight: "500" }],
        body: ["16px", { lineHeight: "1.5", fontWeight: "400" }],
      },
      boxShadow: {
        "04": "0 2px 8px rgba(0, 0, 0, 0.08)",
        "card": "0 4px 16px rgba(0, 0, 0, 0.1)",
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};
export default config;

