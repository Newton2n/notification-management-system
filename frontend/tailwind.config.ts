import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Specified primary color palette: EFE8DD, FF5722, 303841
        cream: {
          DEFAULT: "#EFE8DD",
          50: "#FAF7F2",
          100: "#F5F0E8",
          200: "#EFE8DD",
          300: "#E0D5C3",
          400: "#CFC0A7",
          500: "#B8A589",
        },
        orange: {
          DEFAULT: "#FF5722",
          50: "#FFF3EE",
          100: "#FFE4D7",
          500: "#FF5722",
          600: "#F44336",
          700: "#E64A19",
        },
        charcoal: {
          DEFAULT: "#303841",
          50: "#F0F2F4",
          100: "#E2E5E8",
          200: "#C4CBD1",
          400: "#6C7A89",
          600: "#444E59",
          700: "#3A434D",
          800: "#303841",
          900: "#242B32",
        },
      },
      screens: {
        xs: "480px",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
