/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nexus: {
          electricPurple: "#a855ff",
          electricBlue: "#3b82f6",
          techBlue: "#1d4ed8",
          fluoPink: "#ec4899",
        },
        cmc: {
          blue: "#2563eb",
          teal: "#0ea5e9",
          navy: "#0f172a",
        },
      },
    },
  },
  plugins: [
    // ...existing code...
  ],
};
