import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx,json}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        accent: "var(--color-accent)",
        "accent-hover": "var(--color-accent-hover)",
        "accent-soft": "var(--color-accent-soft)",
        bronze: "var(--color-bronze)",
        "on-accent": "var(--color-on-accent)",
        surface: "var(--color-surface)",
        text: "var(--color-text)",
        "text-light": "var(--color-text-light)",
        "bg-light": "var(--color-bg-light)",
        "bg-alt": "var(--color-bg-alt)",
        border: "var(--color-border)",
      },
      fontFamily: {
        primary: "var(--font-primary)",
        heading: "var(--font-heading)",
      },
    },
  },
  plugins: [],
};
export default config;
