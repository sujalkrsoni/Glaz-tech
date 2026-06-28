/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: { wave: "wave 1.5s linear infinite" },
      colors: {
        whiteBg: "var(--white-bg)",
        iconBlack: "var(--black-icon)",
        infobg: "var(--light-white-bg)",
        info: "var(--light-white-color)",
        primary: "var(--primary-color)",
        secondary: "var(--secondary-color)",
        foreground: "var(--foreground)",
        background: "var(--background)",
      },
      keyframes: {
        wave: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      variants: {
        extend: {
          display: ["print"],
        },
      },
    },
  },
  plugins: [],
};
