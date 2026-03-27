# Cyber Noir Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Pablo Manfredi's personal portfolio site with a "Cyber Noir" dark/glowing aesthetic, interactive 3D terminal, floating tech stack, orbiting project gallery, and ES/EN i18n.

**Architecture:** Next.js 14+ App Router with TypeScript. Tailwind CSS v4 for styling, Framer Motion for animations, React Three Fiber + Drei for 3D scenes. next-intl handles i18n with JSON message files. Single-page layout with smooth scroll.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS v4, Framer Motion, Three.js, React Three Fiber, Drei, next-intl, pnpm

---

## File Structure

```
portfolio/
├── public/
│   ├── MANFREDI_PABLO_CV_ES.pdf
│   ├── noise.svg                          # Noise texture overlay
│   └── projects/                          # Portfolio screenshots (placeholder)
│       ├── giulianacovello.webp
│       ├── tedi.webp
│       ├── movethechain.webp
│       ├── fahse3.webp
│       ├── mindora.webp
│       └── magallanes.webp
├── messages/
│   ├── es.json                            # Spanish translations
│   └── en.json                            # English translations
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx                 # Root layout with fonts, metadata, i18n provider
│   │   │   └── page.tsx                   # Main page composing all sections
│   │   ├── globals.css                    # Tailwind directives + custom CSS (noise, glow, shimmer)
│   │   └── layout.tsx                     # Base HTML layout
│   ├── components/
│   │   ├── navbar.tsx                     # Sticky navbar with auto-hide + lang toggle
│   │   ├── hero.tsx                       # Hero section with name, typewriter, CTA
│   │   ├── terminal-3d.tsx               # React Three Fiber 3D terminal scene
│   │   ├── services.tsx                   # Service cards with glow borders
│   │   ├── tech-stack.tsx                 # Floating tech icons with parallax
│   │   ├── portfolio.tsx                  # Orbiting 3D project gallery
│   │   ├── contact.tsx                    # Contact links + CV download
│   │   ├── particles.tsx                  # Ambient floating particles background
│   │   ├── custom-cursor.tsx             # Custom cursor with light trail
│   │   └── scroll-indicator.tsx          # Animated scroll-down chevron
│   ├── hooks/
│   │   ├── use-mouse-position.ts         # Track mouse for parallax/cursor
│   │   └── use-scroll-direction.ts       # Detect scroll direction for navbar
│   ├── lib/
│   │   └── constants.ts                  # Projects data, services data, tech list
│   └── i18n/
│       ├── request.ts                    # next-intl server config
│       └── routing.ts                    # Locale routing config
├── next.config.ts                        # Next.js config with next-intl plugin
├── tailwind.config.ts                    # Tailwind theme with cyber noir tokens
├── tsconfig.json
└── package.json
```

---

## Task 1: Project Scaffolding & Configuration

**Files:**
- Create: `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `src/app/globals.css`, `src/app/layout.tsx`
- Create: `messages/es.json`, `messages/en.json`
- Create: `src/i18n/request.ts`, `src/i18n/routing.ts`
- Create: `src/app/[locale]/layout.tsx`, `src/app/[locale]/page.tsx`
- Move: `MANFREDI_PABLO_CV_ES.pdf` → `public/MANFREDI_PABLO_CV_ES.pdf`

- [ ] **Step 1: Create Next.js project**

```bash
cd /Users/pablo/Documents/projects/portfolio
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --no-turbopack
```

Accept overwriting existing files if prompted.

- [ ] **Step 2: Install dependencies**

```bash
cd /Users/pablo/Documents/projects/portfolio
pnpm add framer-motion three @react-three/fiber @react-three/drei next-intl
pnpm add -D @types/three
```

- [ ] **Step 3: Move CV to public**

```bash
cp /Users/pablo/Documents/projects/portfolio/MANFREDI_PABLO_CV_ES.pdf /Users/pablo/Documents/projects/portfolio/public/MANFREDI_PABLO_CV_ES.pdf
```

- [ ] **Step 4: Create placeholder project screenshots**

Create `public/projects/` directory with placeholder images. These will be replaced with real screenshots later.

```bash
mkdir -p /Users/pablo/Documents/projects/portfolio/public/projects
```

For now, create a simple SVG placeholder that will be used for all projects:

```bash
# Create a single placeholder SVG
cat > /Users/pablo/Documents/projects/portfolio/public/projects/placeholder.svg << 'SVGEOF'
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="#0a0a1a"/>
  <rect x="50" y="50" width="700" height="500" rx="8" fill="#111122" stroke="#00e5ff" stroke-width="1" opacity="0.5"/>
  <text x="400" y="300" text-anchor="middle" fill="#00e5ff" font-family="monospace" font-size="24" opacity="0.6">Screenshot</text>
</svg>
SVGEOF
```

- [ ] **Step 5: Create noise texture SVG**

Create file `public/noise.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
  <filter id="noise">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#noise)" opacity="0.03"/>
</svg>
```

- [ ] **Step 6: Configure Tailwind with Cyber Noir theme**

Replace `tailwind.config.ts`:

```ts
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
        cyber: {
          bg: "#050505",
          "bg-deep": "#0a0a1a",
          cyan: "#00e5ff",
          purple: "#a855f7",
          text: "#f0f0f0",
          "text-muted": "rgba(240, 240, 240, 0.6)",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        shimmer: "shimmer 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(0, 229, 255, 0.3), 0 0 10px rgba(0, 229, 255, 0.1)" },
          "100%": { boxShadow: "0 0 20px rgba(0, 229, 255, 0.6), 0 0 40px rgba(0, 229, 255, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 7: Set up global CSS**

Replace `src/app/globals.css`:

```css
@import "tailwindcss";

@theme {
  --color-cyber-bg: #050505;
  --color-cyber-bg-deep: #0a0a1a;
  --color-cyber-cyan: #00e5ff;
  --color-cyber-purple: #a855f7;
  --color-cyber-text: #f0f0f0;
  --color-cyber-text-muted: rgba(240, 240, 240, 0.6);

  --font-display: var(--font-space-grotesk), sans-serif;
  --font-mono: var(--font-jetbrains-mono), monospace;
  --font-body: var(--font-inter), sans-serif;

  --animate-shimmer: shimmer 3s ease-in-out infinite;
  --animate-float: float 6s ease-in-out infinite;
  --animate-glow: glow 2s ease-in-out infinite alternate;

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  @keyframes glow {
    0% { box-shadow: 0 0 5px rgba(0, 229, 255, 0.3), 0 0 10px rgba(0, 229, 255, 0.1); }
    100% { box-shadow: 0 0 20px rgba(0, 229, 255, 0.6), 0 0 40px rgba(0, 229, 255, 0.2); }
  }
}

html {
  scroll-behavior: smooth;
}

body {
  background: linear-gradient(180deg, #050505 0%, #0a0a1a 100%);
  color: #f0f0f0;
  min-height: 100vh;
  overflow-x: hidden;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  background: url("/noise.svg") repeat;
  opacity: 0.4;
  pointer-events: none;
  z-index: 50;
}

/* Glow border utility */
.glow-border {
  position: relative;
  border: 1px solid rgba(0, 229, 255, 0.2);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.glow-border:hover {
  border-color: rgba(0, 229, 255, 0.6);
  box-shadow: 0 0 15px rgba(0, 229, 255, 0.3), 0 0 30px rgba(0, 229, 255, 0.1);
}

/* Shimmer text effect */
.shimmer-text {
  background: linear-gradient(
    90deg,
    #f0f0f0 0%,
    #00e5ff 25%,
    #f0f0f0 50%,
    #a855f7 75%,
    #f0f0f0 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shimmer 3s ease-in-out infinite;
}

/* Glow text */
.glow-text {
  text-shadow: 0 0 10px rgba(0, 229, 255, 0.5), 0 0 20px rgba(0, 229, 255, 0.2);
}

/* Selection */
::selection {
  background: rgba(0, 229, 255, 0.3);
  color: #f0f0f0;
}
```

- [ ] **Step 8: Configure next-intl routing**

Create file `src/i18n/routing.ts`:

```ts
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
});
```

Create file `src/i18n/request.ts`:

```ts
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as "es" | "en")) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
```

- [ ] **Step 9: Create translation files**

Create file `messages/es.json`:

```json
{
  "nav": {
    "home": "Inicio",
    "services": "Servicios",
    "techStack": "Tech Stack",
    "portfolio": "Portfolio",
    "contact": "Contacto"
  },
  "hero": {
    "name": "PABLO MANFREDI",
    "roles": ["Full Stack Developer", "Automation Engineer", "API Architect"],
    "downloadCV": "Descargar CV"
  },
  "services": {
    "title": "Servicios",
    "fullstack": {
      "title": "Full Stack Development",
      "description": "Aplicaciones web modernas con React, Next.js y TypeScript. Arquitecturas escalables de frontend a backend."
    },
    "automation": {
      "title": "Automation & Testing",
      "description": "Pipelines E2E con Playwright, Cypress y Selenium. Automatización de flujos y pruebas de rendimiento."
    },
    "api": {
      "title": "API & Backend",
      "description": "APIs REST, servicios serverless con Hono, colas de mensajes con Redis. Bases de datos con Prisma."
    },
    "devops": {
      "title": "DevOps & Infra",
      "description": "Docker, Kubernetes, CI/CD. Deploy y gestión de infraestructura en Vercel y Linux."
    }
  },
  "techStack": {
    "title": "Tech Stack"
  },
  "portfolio": {
    "title": "Portfolio"
  },
  "contact": {
    "title": "Contacto",
    "subtitle": "Tenés un proyecto en mente? Hablemos.",
    "downloadCV": "Descargar CV"
  }
}
```

Create file `messages/en.json`:

```json
{
  "nav": {
    "home": "Home",
    "services": "Services",
    "techStack": "Tech Stack",
    "portfolio": "Portfolio",
    "contact": "Contact"
  },
  "hero": {
    "name": "PABLO MANFREDI",
    "roles": ["Full Stack Developer", "Automation Engineer", "API Architect"],
    "downloadCV": "Download CV"
  },
  "services": {
    "title": "Services",
    "fullstack": {
      "title": "Full Stack Development",
      "description": "Modern web apps with React, Next.js, and TypeScript. Scalable architectures from frontend to backend."
    },
    "automation": {
      "title": "Automation & Testing",
      "description": "E2E pipelines with Playwright, Cypress, and Selenium. Workflow automation and performance testing."
    },
    "api": {
      "title": "API & Backend",
      "description": "REST APIs, serverless with Hono, message queues with Redis. Database management with Prisma."
    },
    "devops": {
      "title": "DevOps & Infra",
      "description": "Docker, Kubernetes, CI/CD. Deploy and infrastructure management on Vercel and Linux."
    }
  },
  "techStack": {
    "title": "Tech Stack"
  },
  "portfolio": {
    "title": "Portfolio"
  },
  "contact": {
    "title": "Contact",
    "subtitle": "Got a project in mind? Let's talk.",
    "downloadCV": "Download CV"
  }
}
```

- [ ] **Step 10: Configure next.config.ts with next-intl plugin**

Replace `next.config.ts`:

```ts
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig = {};

export default withNextIntl(nextConfig);
```

- [ ] **Step 11: Create base HTML layout**

Replace `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pablo Manfredi — Full Stack Developer",
  description:
    "Full Stack Developer specializing in web applications, automation, APIs, and infrastructure.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
```

- [ ] **Step 12: Create locale layout with fonts**

Create file `src/app/[locale]/layout.tsx`:

```tsx
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "es" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 13: Create constants file with data**

Create file `src/lib/constants.ts`:

```ts
export const PROJECTS = [
  {
    name: "Giuliana Covello",
    url: "https://giulianacovello.com.ar",
    image: "/projects/placeholder.svg",
  },
  {
    name: "TEDI",
    url: "https://tedi.com.ar/home",
    image: "/projects/placeholder.svg",
  },
  {
    name: "Move the Chain",
    url: "https://movethechain.com",
    image: "/projects/placeholder.svg",
  },
  {
    name: "FAHSE³",
    url: "https://www.fahse3.com.ar",
    image: "/projects/placeholder.svg",
  },
  {
    name: "Mindora",
    url: "https://mindora.com.ar",
    image: "/projects/placeholder.svg",
  },
  {
    name: "Magallanes GD",
    url: "https://magallanesgd.vercel.app",
    image: "/projects/placeholder.svg",
  },
] as const;

export const TECH_STACK = [
  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "TypeScript", category: "framework" },
  { name: "JavaScript", category: "framework" },
  { name: "Node.js", category: "framework" },
  { name: "Deno", category: "framework" },
  { name: "Bun", category: "framework" },
  { name: "Hono", category: "framework" },
  { name: "Express", category: "framework" },
  { name: "MySQL", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Redis", category: "database" },
  { name: "Prisma", category: "database" },
  { name: "Firebase", category: "database" },
  { name: "Docker", category: "devops" },
  { name: "Kubernetes", category: "devops" },
  { name: "Vercel", category: "devops" },
  { name: "Git", category: "devops" },
  { name: "Playwright", category: "testing" },
  { name: "Cypress", category: "testing" },
  { name: "Selenium", category: "testing" },
  { name: "Jest", category: "testing" },
  { name: "K6", category: "testing" },
  { name: "Grafana", category: "monitoring" },
  { name: "Prometheus", category: "monitoring" },
] as const;

export const SERVICES = [
  { key: "fullstack", icon: "code" },
  { key: "automation", icon: "test" },
  { key: "api", icon: "api" },
  { key: "devops", icon: "infra" },
] as const;

export const CONTACT = {
  whatsapp: "https://wa.me/5491137604148",
  email: "manfredipablof@gmail.com",
  github: "https://github.com/mfpablo",
} as const;

export const TERMINAL_COMMANDS = [
  { text: "$ npm run test", delay: 0 },
  { text: "  PASS  src/api/routes.test.ts", delay: 800 },
  { text: "  PASS  src/auth/session.test.ts", delay: 1200 },
  { text: "  Tests: 24 passed, 24 total", delay: 1800 },
  { text: "", delay: 2200 },
  { text: "$ docker compose up -d", delay: 2500 },
  { text: "  ✔ Container redis started", delay: 3000 },
  { text: "  ✔ Container postgres started", delay: 3300 },
  { text: "  ✔ Container app started", delay: 3600 },
  { text: "", delay: 4000 },
  { text: "$ kubectl get pods", delay: 4300 },
  { text: "  NAME              READY   STATUS", delay: 4800 },
  { text: "  api-7d4b8c        1/1     Running", delay: 5100 },
  { text: "  worker-3f2a1      1/1     Running", delay: 5400 },
  { text: "", delay: 5800 },
  { text: "$ prisma migrate deploy", delay: 6100 },
  { text: "  Applying migration 20240315_add_users", delay: 6600 },
  { text: "  ✔ Migration applied successfully", delay: 7200 },
  { text: "", delay: 7600 },
  { text: "$ vercel --prod", delay: 7900 },
  { text: "  Deploying to production...", delay: 8400 },
  { text: "  ✔ Ready: https://app.vercel.app", delay: 9200 },
] as const;
```

- [ ] **Step 14: Create minimal page to verify setup**

Create file `src/app/[locale]/page.tsx`:

```tsx
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("hero");

  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 className="font-display text-6xl font-bold shimmer-text">
        {t("name")}
      </h1>
    </main>
  );
}
```

- [ ] **Step 15: Verify the app runs**

```bash
cd /Users/pablo/Documents/projects/portfolio
pnpm dev
```

Expected: App runs on localhost:3000, shows "PABLO MANFREDI" with shimmer effect on dark background.

- [ ] **Step 16: Commit scaffolding**

```bash
cd /Users/pablo/Documents/projects/portfolio
git init
echo "node_modules\n.next\n.env*.local" > .gitignore
git add -A
git commit -m "feat: scaffold Next.js project with Tailwind, i18n, and Cyber Noir theme"
```

---

## Task 2: Hooks & Utilities

**Files:**
- Create: `src/hooks/use-mouse-position.ts`
- Create: `src/hooks/use-scroll-direction.ts`

- [ ] **Step 1: Create useMousePosition hook**

Create file `src/hooks/use-mouse-position.ts`:

```ts
"use client";

import { useState, useEffect } from "react";

interface MousePosition {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
        normalizedX: (e.clientX / window.innerWidth) * 2 - 1,
        normalizedY: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return position;
}
```

- [ ] **Step 2: Create useScrollDirection hook**

Create file `src/hooks/use-scroll-direction.ts`:

```ts
"use client";

import { useState, useEffect } from "react";

export function useScrollDirection(): "up" | "down" {
  const [direction, setDirection] = useState<"up" | "down">("up");

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setDirection(currentScrollY > lastScrollY ? "down" : "up");
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return direction;
}
```

- [ ] **Step 3: Commit hooks**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/hooks/
git commit -m "feat: add useMousePosition and useScrollDirection hooks"
```

---

## Task 3: Custom Cursor & Particles

**Files:**
- Create: `src/components/custom-cursor.tsx`
- Create: `src/components/particles.tsx`

- [ ] **Step 1: Create custom cursor component**

Create file `src/components/custom-cursor.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 28 });
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = "none";

    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) {
      document.body.style.cursor = "auto";
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailRef.current.push({ x: e.clientX, y: e.clientY });
      if (trailRef.current.length > 20) trailRef.current.shift();
    };

    const drawTrail = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const trail = trailRef.current;
      for (let i = 0; i < trail.length; i++) {
        const alpha = (i / trail.length) * 0.4;
        const radius = (i / trail.length) * 3;
        ctx.beginPath();
        ctx.arc(trail[i].x, trail[i].y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${alpha})`;
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(drawTrail);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animFrameRef.current = requestAnimationFrame(drawTrail);

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [cursorX, cursorY]);

  const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;
  if (typeof window !== "undefined" && isTouchDevice) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[100]"
      />
      <motion.div
        className="pointer-events-none fixed z-[101] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyber-cyan"
        style={{ left: springX, top: springY }}
      />
      <motion.div
        className="pointer-events-none fixed z-[101] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber-cyan"
        style={{ left: cursorX, top: cursorY }}
      />
    </>
  );
}
```

- [ ] **Step 2: Create particles background**

Create file `src/components/particles.tsx`:

```tsx
"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";

function Particle({ index }: { index: number }) {
  const size = Math.random() * 3 + 1;
  const x = Math.random() * 100;
  const duration = Math.random() * 20 + 15;
  const delay = Math.random() * 10;
  const isCyan = Math.random() > 0.3;

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        backgroundColor: isCyan
          ? "rgba(0, 229, 255, 0.4)"
          : "rgba(168, 85, 247, 0.3)",
      }}
      initial={{ y: "100vh", opacity: 0 }}
      animate={{
        y: "-10vh",
        opacity: [0, 0.8, 0.8, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

export function Particles({ count = 30 }: { count?: number }) {
  const particles = useCallback(() => {
    return Array.from({ length: count }, (_, i) => (
      <Particle key={i} index={i} />
    ));
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles()}
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/custom-cursor.tsx src/components/particles.tsx
git commit -m "feat: add custom cursor with light trail and ambient particles"
```

---

## Task 4: Navbar

**Files:**
- Create: `src/components/navbar.tsx`

- [ ] **Step 1: Create navbar component**

Create file `src/components/navbar.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";

const sections = ["home", "services", "techStack", "portfolio", "contact"] as const;
const sectionIds = ["hero", "services", "tech-stack", "portfolio", "contact"] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const scrollDirection = useScrollDirection();
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.startsWith("/en") ? "en" : "es";
  const otherLocale = currentLocale === "es" ? "en" : "es";

  const handleLanguageToggle = () => {
    router.push(`/${otherLocale}`);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {scrollDirection === "up" && (
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-cyber-bg/60 border-b border-white/5"
        >
          <div className="flex gap-6">
            {sections.map((section, i) => (
              <button
                key={section}
                onClick={() => scrollTo(sectionIds[i])}
                className="font-mono text-sm text-cyber-text-muted hover:text-cyber-cyan transition-colors cursor-none"
              >
                {t(section)}
              </button>
            ))}
          </div>

          <button
            onClick={handleLanguageToggle}
            className="font-mono text-sm px-3 py-1 glow-border rounded text-cyber-cyan cursor-none"
          >
            {otherLocale.toUpperCase()}
          </button>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/navbar.tsx
git commit -m "feat: add sticky navbar with auto-hide and language toggle"
```

---

## Task 5: Hero Section with Typewriter

**Files:**
- Create: `src/components/hero.tsx`
- Create: `src/components/scroll-indicator.tsx`

- [ ] **Step 1: Create scroll indicator**

Create file `src/components/scroll-indicator.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <div className="w-5 h-8 rounded-full border border-cyber-cyan/40 flex items-start justify-center p-1.5">
        <motion.div
          className="w-1 h-1.5 rounded-full bg-cyber-cyan"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Create hero section**

Create file `src/components/hero.tsx`:

```tsx
"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ScrollIndicator } from "./scroll-indicator";
import dynamic from "next/dynamic";

const Terminal3D = dynamic(() => import("./terminal-3d").then((m) => m.Terminal3D), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center">
      <div className="font-mono text-cyber-cyan/50 animate-pulse">
        Loading terminal...
      </div>
    </div>
  ),
});

function Typewriter({ texts }: { texts: string[] }) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = texts[currentTextIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentFullText) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentFullText.substring(0, displayText.length - 1)
          : currentFullText.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentTextIndex, texts]);

  return (
    <span className="font-mono text-cyber-cyan">
      {displayText}
      <span className="animate-pulse">_</span>
    </span>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6 md:px-16 lg:px-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold shimmer-text leading-tight">
            {t("name")}
          </h1>
          <div className="mt-6 text-xl md:text-2xl">
            <Typewriter texts={roles} />
          </div>
          <motion.a
            href="/MANFREDI_PABLO_CV_ES.pdf"
            download
            className="inline-block mt-10 px-8 py-3 font-mono text-sm bg-transparent glow-border rounded text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors cursor-none"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t("downloadCV")}
          </motion.a>
        </motion.div>

        {/* Right: 3D Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[400px] md:h-[500px]"
        >
          <Terminal3D />
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
```

- [ ] **Step 3: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/hero.tsx src/components/scroll-indicator.tsx
git commit -m "feat: add hero section with shimmer name, typewriter roles, and CV download"
```

---

## Task 6: 3D Terminal

**Files:**
- Create: `src/components/terminal-3d.tsx`

- [ ] **Step 1: Create the 3D terminal component**

Create file `src/components/terminal-3d.tsx`:

```tsx
"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { TERMINAL_COMMANDS } from "@/lib/constants";

function TerminalScreen() {
  const [lines, setLines] = useState<string[]>([]);
  const timeRef = useRef(0);
  const commandIndexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      timeRef.current += 100;

      while (
        commandIndexRef.current < TERMINAL_COMMANDS.length &&
        TERMINAL_COMMANDS[commandIndexRef.current].delay <= timeRef.current
      ) {
        const cmd = TERMINAL_COMMANDS[commandIndexRef.current];
        setLines((prev) => {
          const next = [...prev, cmd.text];
          return next.slice(-10);
        });
        commandIndexRef.current++;
      }

      // Loop commands
      if (commandIndexRef.current >= TERMINAL_COMMANDS.length) {
        const lastDelay = TERMINAL_COMMANDS[TERMINAL_COMMANDS.length - 1].delay;
        if (timeRef.current > lastDelay + 2000) {
          timeRef.current = 0;
          commandIndexRef.current = 0;
          setLines([]);
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <group>
      {lines.map((line, i) => (
        <Text
          key={`${i}-${line}`}
          position={[-1.35, 0.7 - i * 0.18, 0.52]}
          fontSize={0.09}
          maxWidth={2.6}
          anchorX="left"
          anchorY="top"
          font="/fonts/JetBrainsMono-Regular.ttf"
          color={
            line.startsWith("$")
              ? "#00e5ff"
              : line.includes("✔") || line.includes("PASS")
                ? "#4ade80"
                : "#a0a0b0"
          }
        >
          {line}
        </Text>
      ))}
    </group>
  );
}

function Monitor({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current || !mouse.current) return;
    const targetRotY = mouse.current.x * 0.15;
    const targetRotX = -mouse.current.y * 0.1;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.05;
  });

  const screenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0a0a1a",
        emissive: "#001a22",
        emissiveIntensity: 0.5,
      }),
    []
  );

  const frameMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a2e",
        metalness: 0.8,
        roughness: 0.2,
      }),
    []
  );

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef}>
        {/* Monitor frame */}
        <RoundedBox args={[3.2, 2.2, 0.15]} radius={0.08} smoothness={4}>
          <primitive object={frameMaterial} attach="material" />
        </RoundedBox>

        {/* Screen */}
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.9, 1.9]} />
          <primitive object={screenMaterial} attach="material" />
        </mesh>

        {/* Screen border glow */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[3.0, 2.0]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.03} />
        </mesh>

        {/* Terminal text */}
        <group position={[0, 0, 0.07]}>
          <TerminalScreen />
        </group>

        {/* Stand */}
        <mesh position={[0, -1.3, -0.1]}>
          <boxGeometry args={[0.3, 0.5, 0.1]} />
          <primitive object={frameMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -1.55, 0]}>
          <boxGeometry args={[1, 0.05, 0.5]} />
          <primitive object={frameMaterial} attach="material" />
        </mesh>
      </group>
    </Float>
  );
}

export function Terminal3D() {
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      className="cursor-none"
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 2, 4]} intensity={0.8} color="#00e5ff" />
      <pointLight position={[-2, -1, 3]} intensity={0.4} color="#a855f7" />
      <Monitor mouse={mouseRef} />
    </Canvas>
  );
}
```

- [ ] **Step 2: Download JetBrains Mono font for Three.js**

```bash
mkdir -p /Users/pablo/Documents/projects/portfolio/public/fonts
curl -L -o /Users/pablo/Documents/projects/portfolio/public/fonts/JetBrainsMono-Regular.ttf "https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/ttf/JetBrainsMono-Regular.ttf"
```

- [ ] **Step 3: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/terminal-3d.tsx public/fonts/
git commit -m "feat: add interactive 3D terminal with running commands and mouse tracking"
```

---

## Task 7: Services Section

**Files:**
- Create: `src/components/services.tsx`

- [ ] **Step 1: Create services component**

Create file `src/components/services.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const icons: Record<string, JSX.Element> = {
  code: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  test: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  ),
  api: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  infra: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="6" rx="1" />
      <rect x="2" y="15" width="20" height="6" rx="1" />
      <path d="M6 6h.01M6 18h.01" />
    </svg>
  ),
};

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold glow-text mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.key}
              className="glow-border rounded-lg p-8 bg-white/[0.02] backdrop-blur-sm cursor-none"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ animation: `float 6s ease-in-out ${i * 0.5}s infinite` }}
            >
              <div className="text-cyber-cyan mb-4">
                {icons[service.icon]}
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 text-cyber-text">
                {t(`${service.key}.title`)}
              </h3>
              <p className="text-cyber-text-muted text-sm leading-relaxed">
                {t(`${service.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/services.tsx
git commit -m "feat: add services section with glow-border cards"
```

---

## Task 8: Tech Stack Section

**Files:**
- Create: `src/components/tech-stack.tsx`

- [ ] **Step 1: Create tech stack component**

Create file `src/components/tech-stack.tsx`:

```tsx
"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { TECH_STACK } from "@/lib/constants";

const categoryColors: Record<string, string> = {
  framework: "#00e5ff",
  database: "#a855f7",
  devops: "#4ade80",
  testing: "#f97316",
  monitoring: "#ec4899",
};

function TechItem({
  name,
  category,
  index,
}: {
  name: string;
  category: string;
  index: number;
}) {
  const color = categoryColors[category] || "#00e5ff";

  // Pseudo-random but deterministic positioning
  const seed = index * 2654435761;
  const col = index % 5;
  const row = Math.floor(index / 5);
  const offsetX = ((seed % 40) - 20);
  const offsetY = ((seed % 30) - 15);

  return (
    <motion.div
      className="absolute cursor-none select-none"
      style={{
        left: `${col * 20 + 2 + offsetX * 0.3}%`,
        top: `${row * 25 + 5 + offsetY * 0.3}%`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      whileHover={{ scale: 1.3, zIndex: 10 }}
    >
      <motion.div
        className="px-4 py-2 rounded-lg border border-white/10 bg-white/[0.03] backdrop-blur-sm font-mono text-sm whitespace-nowrap transition-all duration-300"
        whileHover={{
          borderColor: color,
          boxShadow: `0 0 15px ${color}40, 0 0 30px ${color}20`,
        }}
        style={{ color }}
      >
        {name}
      </motion.div>
    </motion.div>
  );
}

export function TechStack() {
  const t = useTranslations("techStack");
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) * 0.02);
    mouseY.set((e.clientY - centerY) * 0.02);
  };

  return (
    <section id="tech-stack" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold glow-text mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative h-[500px] md:h-[600px]"
        >
          <motion.div
            className="relative w-full h-full"
            style={{ x: springX, y: springY }}
          >
            {TECH_STACK.map((tech, i) => (
              <TechItem
                key={tech.name}
                name={tech.name}
                category={tech.category}
                index={i}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/tech-stack.tsx
git commit -m "feat: add tech stack section with floating parallax items"
```

---

## Task 9: Portfolio Section

**Files:**
- Create: `src/components/portfolio.tsx`

- [ ] **Step 1: Create portfolio gallery component**

Create file `src/components/portfolio.tsx`:

```tsx
"use client";

import { useRef, useMemo } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "@/lib/constants";

function ProjectCard({
  name,
  url,
  index,
  total,
}: {
  name: string;
  url: string;
  index: number;
  total: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const angle = (index / total) * Math.PI * 2;
  const radius = 3;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * 0.15;
    const currentAngle = angle + t;
    groupRef.current.position.x = Math.cos(currentAngle) * radius;
    groupRef.current.position.z = Math.sin(currentAngle) * radius;
    groupRef.current.position.y = Math.sin(currentAngle * 2) * 0.3;
    // Face center
    groupRef.current.lookAt(0, 0, 0);
    groupRef.current.rotateY(Math.PI);
  });

  const handleClick = () => {
    window.open(url, "_blank");
  };

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a2e",
        metalness: 0.5,
        roughness: 0.3,
      }),
    []
  );

  return (
    <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
      <group ref={groupRef} onClick={handleClick}>
        <RoundedBox args={[2, 1.3, 0.08]} radius={0.05} smoothness={4}>
          <primitive object={material} attach="material" />
        </RoundedBox>

        {/* Screen area */}
        <mesh position={[0, 0.1, 0.045]}>
          <planeGeometry args={[1.7, 0.9]} />
          <meshStandardMaterial
            color="#0a0a1a"
            emissive="#001522"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Project name */}
        <Text
          position={[0, -0.45, 0.05]}
          fontSize={0.1}
          color="#00e5ff"
          anchorY="middle"
          font="/fonts/JetBrainsMono-Regular.ttf"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 3, 0]} intensity={0.6} color="#00e5ff" />
      <pointLight position={[0, -3, 0]} intensity={0.3} color="#a855f7" />
      {PROJECTS.map((project, i) => (
        <ProjectCard
          key={project.name}
          name={project.name}
          url={project.url}
          index={i}
          total={PROJECTS.length}
        />
      ))}
    </>
  );
}

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold glow-text mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="h-[500px] md:h-[600px] cursor-none">
          <Canvas camera={{ position: [0, 1.5, 6], fov: 50 }}>
            <Scene />
          </Canvas>
        </div>

        {/* Mobile fallback */}
        <div className="md:hidden mt-8 flex flex-col gap-4">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-border rounded-lg p-4 bg-white/[0.02] font-mono text-sm text-cyber-cyan cursor-none"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {project.name}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/portfolio.tsx
git commit -m "feat: add 3D orbiting portfolio gallery with mobile fallback"
```

---

## Task 10: Contact Section

**Files:**
- Create: `src/components/contact.tsx`

- [ ] **Step 1: Create contact component**

Create file `src/components/contact.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const links = [
  {
    key: "whatsapp",
    href: CONTACT.whatsapp,
    label: "WhatsApp",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    key: "email",
    href: `mailto:${CONTACT.email}`,
    label: CONTACT.email,
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 4L12 13 2 4" />
      </svg>
    ),
  },
  {
    key: "github",
    href: CONTACT.github,
    label: "GitHub",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold glow-text mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <motion.p
          className="text-cyber-text-muted text-lg mb-16 font-mono"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {t("subtitle")}
        </motion.p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {links.map((link, i) => (
            <motion.a
              key={link.key}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 glow-border rounded-lg bg-white/[0.02] text-cyber-cyan font-mono text-sm hover:bg-cyber-cyan/10 transition-colors cursor-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {link.icon}
              {link.label}
            </motion.a>
          ))}
        </div>

        <motion.a
          href="/MANFREDI_PABLO_CV_ES.pdf"
          download
          className="inline-block mt-12 px-8 py-3 font-mono text-sm bg-transparent glow-border rounded text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors cursor-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
        >
          {t("downloadCV")}
        </motion.a>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/components/contact.tsx
git commit -m "feat: add contact section with WhatsApp, email, and GitHub links"
```

---

## Task 11: Assemble Page & Final Wiring

**Files:**
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Wire all sections into the main page**

Replace `src/app/[locale]/page.tsx`:

```tsx
import dynamic from "next/dynamic";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { TechStack } from "@/components/tech-stack";
import { Contact } from "@/components/contact";

const Portfolio = dynamic(
  () => import("@/components/portfolio").then((m) => m.Portfolio),
  { ssr: false }
);

const Particles = dynamic(
  () => import("@/components/particles").then((m) => m.Particles),
  { ssr: false }
);

const CustomCursor = dynamic(
  () => import("@/components/custom-cursor").then((m) => m.CustomCursor),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Particles count={25} />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TechStack />
        <Portfolio />
        <Contact />
      </main>
    </>
  );
}
```

- [ ] **Step 2: Verify the full page runs**

```bash
cd /Users/pablo/Documents/projects/portfolio
pnpm dev
```

Expected: Full page loads with all sections, 3D terminal, particles, cursor, navbar, i18n toggle.

- [ ] **Step 3: Commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add src/app/
git commit -m "feat: assemble all sections into main page with dynamic imports"
```

---

## Task 12: Final Polish & Mobile Responsive

**Files:**
- Modify: `src/components/custom-cursor.tsx` (already handles touch detection)
- Modify: `src/components/portfolio.tsx` (already has mobile fallback)

- [ ] **Step 1: Verify mobile responsiveness**

Open dev tools, check mobile viewport. The following should work:
- Navbar collapses properly
- Hero stacks vertically (text on top, terminal below)
- Service cards stack in single column
- Tech stack items don't overflow
- Portfolio shows mobile fallback list
- Contact links stack vertically
- Custom cursor is hidden on touch devices
- Particles count is reduced

- [ ] **Step 2: Final commit**

```bash
cd /Users/pablo/Documents/projects/portfolio
git add -A
git commit -m "feat: complete Cyber Noir portfolio - ready for first review"
```
