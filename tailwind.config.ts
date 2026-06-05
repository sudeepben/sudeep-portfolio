import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08090d",
        graphite: "#11131a",
        line: "rgba(255,255,255,0.12)",
        mist: "#e8ebf0",
        acid: "#b9ff66",
        ember: "#ff7a45",
        cyan: "#69e8ff"
      },
      fontFamily: {
        sans: ["Helvetica Neue", "Arial", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Helvetica Neue", "Arial", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(185,255,102,0.16)"
      }
    }
  },
  plugins: []
};

export default config;
