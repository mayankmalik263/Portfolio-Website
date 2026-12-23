import type { Config } from "tailwindcss";

/* The names that the shared parts use. The notebook pages have their own CSS files. */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // The phone menu changes to the desktop menu here.
      screens: { desk: "992px" },
      borderRadius: { "2xl": "6px", xl: "6px", lg: "6px", md: "4px", sm: "2px" },
      colors: {
        ink: "#111214",
        graphite: "#111214",
        paper: "#EEEAE3",
        bone: "#EEEAE3",
        chip: "#18191C",
        panel: "#18191C",
        line: "#2B2E33",
        hud: "#8F8A82",
        sheet: "#EBEBEB",
        sodium: "#FFD23F",
      },
      fontFamily: {
        display: "var(--g-display)",
        serif: "var(--g-display)",
        sans: "var(--g-body)",
        mono: "var(--g-mono)",
      },
    },
  },
} satisfies Config;
