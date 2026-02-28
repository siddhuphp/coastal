import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FDF9EC",
          100: "#FBF2D4",
          200: "#F6E4A3",
          300: "#F0D06E",
          400: "#E8BA42",
          500: "#C9A84C",
          600: "#A8882E",
          700: "#856719",
          800: "#614B0F",
          900: "#3D2F08",
        },
        earth: {
          50: "#F6F4EF",
          100: "#EDE9DF",
          200: "#D9D0BC",
          300: "#C2B596",
          400: "#A89870",
          500: "#8B7A52",
          600: "#6E5F3D",
          700: "#52462A",
          800: "#362E19",
          900: "#1C1709",
        },
        dark: "#0D0D0D",
        cream: "#FAFAF7",
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9A84C 0%, #F0D06E 50%, #C9A84C 100%)",
        "dark-gradient": "linear-gradient(135deg, #0D0D0D 0%, #1A1A1A 50%, #111111 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "slide-in-left": "slideInLeft 0.6s ease-out",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        gold: "0 4px 30px rgba(201, 168, 76, 0.25)",
        "gold-lg": "0 8px 40px rgba(201, 168, 76, 0.4)",
        luxury: "0 20px 60px rgba(0, 0, 0, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
