import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070815",
          900: "#0b0d1f",
          850: "#10132a",
          800: "#151936",
        },
        violet: {
          450: "#946bf7",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "violet-glow":
          "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.22), rgba(7, 8, 21, 0) 70%)",
        "violet-gradient":
          "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
      },
      boxShadow: {
        glow: "0 0 32px -4px rgba(139, 92, 246, 0.45)",
        "card-dark": "0 14px 40px -15px rgba(0, 0, 0, 0.65)",
      },
    },
  },
  plugins: [],
};

export default config;
