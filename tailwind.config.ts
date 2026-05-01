import type { Config } from "tailwindcss";
import { withUt } from "uploadthing/tw";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f7f1e6",
        parchment: "#efe3cd",
        ink: "#17212b",
        slateblue: "#27384f",
        moss: "#40624d",
        brass: "#b08a42",
        oxblood: "#7c352d"
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 33, 43, 0.12)"
      }
    }
  },
  plugins: []
};

export default withUt(config);
