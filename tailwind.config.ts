import type { Config } from "tailwindcss";

/* The names that the shared parts use. The notebook pages have their own CSS files. */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#111214", paper: "#EEEAE3", chip: "#18191C" },
      fontFamily: { sans: "var(--g-body)", mono: "var(--g-mono)" },
    },
  },
} satisfies Config;
