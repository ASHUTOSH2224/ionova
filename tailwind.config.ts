import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    // Blog templates — their utility classes used to be generated only via the old Ghost React views
    "./src/pages/blogs.astro",
    "./src/pages/blog/**/*.astro",
  ],
  // Classes that the removed Ghost React views (src/views/Blogs.tsx, BlogPost.tsx) used to pull
  // into the shared stylesheet. Kept so every page's CSS stays identical to before their removal.
  safelist: [
    "-left-4", "-right-4", "-space-x-2", "animate-spin",
    "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))]",
    "bg-[url('https://grainy-gradients.vercel.app/noise.svg')]",
    "duration-700", "ease-out", "from-blue-100/40",
    "group-hover:-rotate-3", "group-hover:rotate-3", "group-hover:scale-110",
    "hover:bg-slate-100", "hover:border-blue-600", "md:pb-0", "min-h-[60vh]",
    "mix-blend-overlay", "mt-16", "opacity-[0.015]", "pb-2",
    "shadow-blue-900/20", "shadow-blue-900/5", "via-transparent",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Figtree", "Inter", "system-ui", "sans-serif"],
        heading: ["Figtree", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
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
        // Brand colors
        navy: {
          950: "hsl(var(--navy-950))",
          900: "hsl(var(--navy-900))",
          800: "hsl(var(--navy-800))",
        },
        blue: {
          700: "hsl(var(--blue-700))",
          600: "hsl(var(--blue-600))",
          500: "hsl(var(--blue-500))",
          400: "hsl(var(--blue-400))",
        },
        sky: {
          200: "hsl(var(--sky-200))",
        },
        teal: {
          500: "hsl(var(--teal-500))",
        },
        cyan: {
          400: "hsl(var(--cyan-400))",
        },
        surface: {
          1: "hsl(var(--surface-1))",
          2: "hsl(var(--surface-2))",
          3: "hsl(var(--surface-3))",
        },
        "border-strong": "hsl(var(--border-strong))",
        "text-muted": "hsl(var(--text-muted))",
        "text-label": "hsl(var(--text-label))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        glow: "var(--shadow-glow)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
