import plugin from "tailwindcss/plugin";

/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        bg: {
          primary: "#FAF9F6",
          secondary: "#E9E9E9",
          tertiary: "#D6D5D2",
        },
        txt: {
          primary: "#2C2C2C",
          secondary: "#6B6B6B",
          muted: "#9B9B9B",
        },
        border: {
          DEFAULT: "#D0CFC9",
          light: "#E0DFD9",
        },
      },
      fontFamily: {
        sans: ["Noto Sans SC", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      width: {
        sidebar: "280px",
        "sidebar-collapsed": "72px",
      },
      backdropBlur: {
        glass: "12px",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      const accent: Record<string, React.CSSProperties> = {};

      accent[".accent-text"] = { color: "var(--accent)" };
      accent[".accent-bg"] = { "background-color": "var(--accent)" };
      accent[".accent-border"] = { "border-color": "var(--accent)" };

      const opacities = [5, 10, 15, 20, 30, 40, 50, 60, 80] as const;
      for (const o of opacities) {
        const v = o / 100;
        accent[`.accent-text-${o}`] = { color: `rgba(var(--accent-rgb), ${v})` };
        accent[`.accent-bg-${o}`] = { "background-color": `rgba(var(--accent-rgb), ${v})` };
        accent[`.accent-border-${o}`] = { "border-color": `rgba(var(--accent-rgb), ${v})` };
      }

      accent[".accent-ring"] = { "--tw-ring-color": "var(--accent)" };
      accent[".accent-ring-20"] = { "--tw-ring-color": "rgba(var(--accent-rgb), 0.2)" };
      accent[".accent-ring-30"] = { "--tw-ring-color": "rgba(var(--accent-rgb), 0.3)" };

      addUtilities(accent);
    }),
  ],
};
