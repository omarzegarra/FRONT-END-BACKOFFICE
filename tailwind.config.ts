import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        red: {
          100: "#EC0000"
        },
        blue: {
          200: "#1164E7",
          300: "#0A3D8D",
          400: "#14205B",
          600: "#0C1438",
        },
        gray: {
          50: "#777EA0",
          100: "#E7E7E7",
          150: "#FAFAFA",
          200: "#82858B",
          250: "#9FA4BC",
          300: "#E7E9EB",
          350: "#262626",
          400: "#374151",
          450: "#1F2937",
        },
        skyblue: {
          100: "#B8E2FF",
          150: "#D2E3F6",
          250: "#E4EDFF",
          300: "#2C6CB4",
          700: "#B2D0FF",
          800: "#EBF7FF"
        },
        green: {
          100: "#74C947",
          150: "#78D700"
        }
      }
    },
  },
  plugins: [],
};
export default config;

