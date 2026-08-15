import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        platinum: "#C6C6C6",
        "platinum-dark": "#9C9C9C",
        chrome: "#DEDEDE",
        ink: "#0E0E10",
        paper: "#F5F3EC",
        highlight: "#000090",
        "highlight-light": "#3A3AC0",
        phosphor: "#3CFF7A",
        amber: "#FFB000",
        crt: "#0B0F0A",
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "monospace"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        win: "2px 2px 0 0 rgba(0,0,0,0.85)",
        "win-lg": "4px 4px 0 0 rgba(0,0,0,0.85)",
        inset: "inset 1px 1px 0 #fff, inset -1px -1px 0 #6b6b6b",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "92%": { opacity: "1" },
          "93%": { opacity: "0.86" },
          "94%": { opacity: "1" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        scanline: "scanline 6s linear infinite",
        flicker: "flicker 6s infinite",
      },
    },
  },
  plugins: [],
};
export default config;
