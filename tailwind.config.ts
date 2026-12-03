import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#08080c", cyan: { glow: "#5ff2ff" }, pink: { glow: "#ff5fd2" } } } },
  plugins: [],
} satisfies Config;
