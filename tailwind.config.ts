import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./services/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1180px"
      }
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        saffron: {
          50: "#fff8ec",
          100: "#ffedcb",
          300: "#ffbd62",
          500: "#f47c20",
          700: "#bd4513"
        },
        lotus: {
          500: "#b42359",
          700: "#861441"
        },
        peacock: {
          500: "#007c89",
          700: "#075c65"
        },
        temple: {
          900: "#1d1711"
        }
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(29, 23, 17, 0.08)",
        lift: "0 18px 30px rgba(11, 36, 39, 0.12)"
      },
      fontFamily: {
        sans: [
          "Noto Sans Telugu",
          "Nirmala UI",
          "Gautami",
          "Inter",
          "ui-sans-serif",
          "system-ui"
        ],
        display: [
          "Noto Serif Telugu",
          "Noto Sans Telugu",
          "Nirmala UI",
          "Georgia",
          "serif"
        ]
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        enterUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        ticker: "ticker 34s linear infinite",
        enterUp: "enterUp 600ms ease both"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
