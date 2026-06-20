import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06111d",
        paper: "#f6f1e8",
        amberGlow: "#f3b14b",
        coral: "#ff7f66",
        mint: "#79d6bf",
        slateDeep: "#132334"
      },
      boxShadow: {
        glow: "0 20px 80px rgba(243, 177, 75, 0.22)",
        panel: "0 18px 60px rgba(6, 17, 29, 0.18)"
      },
      backgroundImage: {
        "sunrise-radial": "radial-gradient(circle at top left, rgba(243,177,75,0.35), transparent 40%), radial-gradient(circle at top right, rgba(121,214,191,0.28), transparent 32%), linear-gradient(180deg, #08111d 0%, #0f1724 42%, #f6f1e8 42%, #f6f1e8 100%)"
      }
    }
  },
  plugins: []
};

export default config;
