import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Nunito Sans', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Nunito Sans', 'sans-serif'],
        'dennis-display': ['Bebas Neue', 'Impact', 'sans-serif'],
        'dennis-text': ['Outfit', 'Arial', 'sans-serif'],
        'dennis-accent': ['Caveat', 'cursive'],
      },

      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        charcoal: {
          DEFAULT: "hsl(var(--charcoal))",
          foreground: "hsl(var(--charcoal-foreground))",
        },
        "surface-warm": {
          DEFAULT: "hsl(var(--surface-warm))",
          foreground: "hsl(var(--surface-warm-foreground))",
        },
        anchor: {
          DEFAULT: "hsl(var(--anchor))",
          foreground: "hsl(var(--anchor-foreground))",
        },
        "section-yellow": {
          DEFAULT: "hsl(var(--section-yellow))",
          foreground: "hsl(var(--section-yellow-foreground))",
        },
        ev: {
          purple: "hsl(var(--primary))",
          yellow: "hsl(var(--secondary))",
          lilac: "hsl(var(--ev-lilac))",
          paper: "hsl(var(--ev-paper))",
          ink: "hsl(var(--ev-ink))",
          grape: "hsl(var(--ev-grape))",
          white: "hsl(var(--background))",
        },
        venture: {
          brand: "hsl(var(--venture-brand))",
          web: "hsl(var(--venture-web))",
          app: "hsl(var(--venture-app))",
          ai: "hsl(var(--venture-ai))",
        },
        plum: {
          DEFAULT: "hsl(var(--plum))",
          foreground: "hsl(var(--plum-foreground))",
        },
        paper: {
          DEFAULT: "hsl(var(--paper))",
          foreground: "hsl(var(--paper-foreground))",
        },
        lilac: {
          DEFAULT: "hsl(var(--lilac))",
          foreground: "hsl(var(--lilac-foreground))",
        },
        coral: {
          DEFAULT: "hsl(var(--coral))",
          foreground: "hsl(var(--coral-foreground))",
        },
        lime: {
          DEFAULT: "hsl(var(--lime))",
          foreground: "hsl(var(--lime-foreground))",
        },


        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "marquee": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-once": {
          "0%": { boxShadow: "0 0 0 0 hsl(var(--secondary) / 0.5)" },
          "70%": { boxShadow: "0 0 0 14px hsl(var(--secondary) / 0)" },
          "100%": { boxShadow: "0 0 0 0 hsl(var(--secondary) / 0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "marquee": "marquee 32s linear infinite",
        "pulse-once": "pulse-once 1.5s ease-out 0.5s 2",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
