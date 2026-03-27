# Retro City Pop Theme — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Retro City Pop theme — 80s Japanese city pop / Miami Vice aesthetic with sunset gradients, chrome typography, perspective grid, katakana particles, equalizer tech stack, vinyl portfolio, and neon contact.

**Architecture:** Add `"retro-citypop"` as a 4th theme option, create all section components in `src/components/retro-citypop/`, add theme CSS, register in context and router. Follow the same isolation pattern as the other three themes.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS v4, Framer Motion, next-intl, Google Fonts (Pacifico)

**Spec:** `docs/superpowers/specs/2026-03-27-retro-citypop-design.md`

---

## File Structure

```
src/components/retro-citypop/
  page.tsx
  navbar.tsx
  hero.tsx
  services.tsx
  tech-stack.tsx
  portfolio.tsx
  contact.tsx
  perspective-grid.tsx
  retro-sun.tsx
  katakana-particles.tsx
  custom-cursor.tsx
src/app/
  retro-citypop.css
src/context/
  theme-context.tsx          (modify — add "retro-citypop")
src/app/[locale]/
  page.tsx                   (modify — add routing case)
  layout.tsx                 (modify — add Pacifico font)
```

---

### Task 1: Register theme and add Pacifico font

**Files:**
- Modify: `src/context/theme-context.tsx`
- Modify: `src/app/[locale]/page.tsx`
- Modify: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Add "retro-citypop" to theme-context.tsx**

In `src/context/theme-context.tsx`, change the Theme type:
```tsx
export type Theme = "cyber-noir" | "glitch-terminal" | "brutalist-tech" | "retro-citypop";
```

And add to THEME_ORDER:
```tsx
const THEME_ORDER: Theme[] = ["cyber-noir", "glitch-terminal", "brutalist-tech", "retro-citypop"];
```

- [ ] **Step 2: Add Pacifico font to layout.tsx**

In `src/app/[locale]/layout.tsx`, add the import:
```tsx
import { Syne, Space_Grotesk, JetBrains_Mono, Inter, Anton, Pacifico } from "next/font/google";
```

Add the font config:
```tsx
const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pacifico",
  display: "swap",
});
```

Add `${pacifico.variable}` to the html className string.

- [ ] **Step 3: Add routing case in page.tsx**

In `src/app/[locale]/page.tsx`, add import:
```tsx
import { RetroCitypopPage } from "@/components/retro-citypop/page";
```

Add case before default:
```tsx
case "retro-citypop":
  return <RetroCitypopPage />;
```

- [ ] **Step 4: Create a minimal placeholder page**

```bash
mkdir -p src/components/retro-citypop
```

Create `src/components/retro-citypop/page.tsx`:
```tsx
"use client";

export function RetroCitypopPage() {
  return (
    <div className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(180deg, #1a0a2e 0%, #0d0533 100%)", color: "#FFF0F5", fontFamily: "var(--font-pacifico), cursive" }}
    >
      <h1 className="text-4xl">Coming Soon</h1>
    </div>
  );
}
```

- [ ] **Step 5: Verify and commit**

```bash
npx tsc --noEmit
git add -A
git commit -m "feat(retro-citypop): register theme, add Pacifico font, add placeholder"
```

---

### Task 2: Theme CSS

**Files:**
- Create: `src/app/retro-citypop.css`

- [ ] **Step 1: Create the CSS file**

```css
/* Retro City Pop theme styles */

/* Chrome text effect for headings */
.rc-chrome-text {
  background: linear-gradient(180deg, #fff 0%, #FF6B9D 40%, #FF9A5C 60%, #fff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Neon glow text */
.rc-neon-pink {
  text-shadow: 0 0 7px #FF6B9D, 0 0 20px #FF6B9D, 0 0 40px #FF6B9D;
}

.rc-neon-cyan {
  text-shadow: 0 0 7px #7DF9FF, 0 0 20px #7DF9FF, 0 0 40px #7DF9FF;
}

.rc-neon-violet {
  text-shadow: 0 0 7px #C77DFF, 0 0 20px #C77DFF, 0 0 40px #C77DFF;
}

/* Neon flicker on hover */
@keyframes rc-neon-flicker {
  0%, 100% { opacity: 1; }
  5% { opacity: 0.7; }
  10% { opacity: 1; }
  15% { opacity: 0.85; }
  20% { opacity: 1; }
}

.rc-neon-flicker:hover {
  animation: rc-neon-flicker 0.4s ease-in-out;
}

/* Perspective grid animation */
@keyframes rc-grid-scroll {
  from { background-position-y: 0; }
  to { background-position-y: 50px; }
}

.rc-grid-animate {
  animation: rc-grid-scroll 2s linear infinite;
}

/* Equalizer bar pulse */
@keyframes rc-eq-pulse {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(0.85); }
}

.rc-eq-pulse {
  animation: rc-eq-pulse 1.5s ease-in-out infinite;
  transform-origin: bottom;
}

/* Vinyl disc slide on hover */
@keyframes rc-disc-slide {
  from { transform: translateX(0); }
  to { transform: translateX(30%); }
}

/* Glow border for cards */
.rc-glow-border {
  border: 1px solid rgba(255, 107, 157, 0.2);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.rc-glow-border:hover {
  border-color: rgba(255, 107, 157, 0.6);
  box-shadow: 0 0 15px rgba(255, 107, 157, 0.3), 0 0 30px rgba(127, 223, 255, 0.1);
}

/* Scanlines for equalizer */
.rc-scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(255, 107, 157, 0.03) 2px,
    rgba(255, 107, 157, 0.03) 4px
  );
  pointer-events: none;
}

/* Pink glow pulse for scroll indicator */
@keyframes rc-glow-pulse {
  0%, 100% { text-shadow: 0 0 5px #FF6B9D, 0 0 10px #FF6B9D; opacity: 0.6; }
  50% { text-shadow: 0 0 15px #FF6B9D, 0 0 30px #FF6B9D; opacity: 1; }
}

.rc-glow-pulse {
  animation: rc-glow-pulse 2s ease-in-out infinite;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/retro-citypop.css
git commit -m "feat(retro-citypop): add theme-specific CSS"
```

---

### Task 3: Background Effects (Perspective Grid + Katakana Particles)

**Files:**
- Create: `src/components/retro-citypop/perspective-grid.tsx`
- Create: `src/components/retro-citypop/katakana-particles.tsx`

- [ ] **Step 1: Create perspective-grid.tsx**

CSS-only perspective grid with converging lines.

```tsx
"use client";

export function PerspectiveGrid() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Horizontal lines */}
      <div
        className="absolute left-0 right-0 bottom-0 h-[60vh] rc-grid-animate"
        style={{
          background: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 48px,
              rgba(255, 107, 157, 0.08) 48px,
              rgba(255, 107, 157, 0.08) 50px
            )
          `,
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "center bottom",
        }}
      />
      {/* Vertical lines */}
      <div
        className="absolute left-0 right-0 bottom-0 h-[60vh]"
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 48px,
              rgba(199, 125, 255, 0.06) 48px,
              rgba(199, 125, 255, 0.06) 50px
            )
          `,
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "center bottom",
        }}
      />
    </div>
  );
}
```

- [ ] **Step 2: Create katakana-particles.tsx**

```tsx
"use client";

import { motion } from "framer-motion";

const KATAKANA = ["シティ", "ポップ", "東京", "ネオン", "夜", "夢", "音楽", "光", "風", "波", "星", "虹", "空", "海", "花", "月", "雨", "雲", "炎", "影"];

const COLORS = ["#FF6B9D", "#C77DFF", "#7DF9FF", "#FF9A5C"];

function KatakanaChar({ index }: { index: number }) {
  const hash = (index * 2654435761) >>> 0;
  const char = KATAKANA[hash % KATAKANA.length];
  const color = COLORS[hash % COLORS.length];
  const x = ((hash * 7) % 100);
  const duration = ((hash * 13) % 15) + 10;
  const delay = ((hash * 17) % 12);
  const fontSize = (hash % 3) + 12;
  const opacity = 0.1 + (hash % 3) * 0.05;

  return (
    <motion.div
      className="absolute font-mono"
      style={{
        left: `${x}%`,
        fontSize: `${fontSize}px`,
        color,
        opacity,
      }}
      initial={{ y: "110vh" }}
      animate={{ y: "-10vh" }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {char}
    </motion.div>
  );
}

export function KatakanaParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: 20 }, (_, i) => (
        <KatakanaChar key={i} index={i} />
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/retro-citypop/perspective-grid.tsx src/components/retro-citypop/katakana-particles.tsx
git commit -m "feat(retro-citypop): add perspective grid and katakana particles"
```

---

### Task 4: Custom Cursor

**Files:**
- Create: `src/components/retro-citypop/custom-cursor.tsx`

- [ ] **Step 1: Create the pink glow cursor with trail**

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
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailRef.current.push({ x: e.clientX, y: e.clientY });
      if (trailRef.current.length > 20) trailRef.current.shift();
    };

    const drawTrail = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        animFrameRef.current = requestAnimationFrame(drawTrail);
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        animFrameRef.current = requestAnimationFrame(drawTrail);
        return;
      }

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const trail = trailRef.current;
      for (let i = 0; i < trail.length; i++) {
        const progress = i / trail.length;
        const alpha = progress * 0.4;
        const radius = progress * 3;
        // Gradient from violet to pink
        const r = Math.round(199 + (255 - 199) * progress);
        const g = Math.round(125 + (107 - 125) * progress);
        const b = Math.round(255 + (157 - 255) * progress);
        ctx.beginPath();
        ctx.arc(trail[i].x, trail[i].y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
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

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[100]"
      />
      {/* Outer glow ring */}
      <motion.div
        className="pointer-events-none fixed z-[101] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: springX,
          top: springY,
          border: "1px solid rgba(255, 107, 157, 0.5)",
          boxShadow: "0 0 10px rgba(255, 107, 157, 0.3)",
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed z-[101] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: cursorX,
          top: cursorY,
          backgroundColor: "#FF6B9D",
          boxShadow: "0 0 8px #FF6B9D",
        }}
      />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/retro-citypop/custom-cursor.tsx
git commit -m "feat(retro-citypop): add pink glow cursor with gradient trail"
```

---

### Task 5: Navbar

**Files:**
- Create: `src/components/retro-citypop/navbar.tsx`

- [ ] **Step 1: Create the navbar**

```tsx
"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  { id: "hero", key: "home" },
  { id: "services", key: "services" },
  { id: "tech-stack", key: "techStack" },
  { id: "portfolio", key: "portfolio" },
  { id: "contact", key: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const scrollDirection = useScrollDirection();
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.startsWith("/en") ? "en" : "es";
  const otherLocale = currentLocale === "es" ? "en" : "es";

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
          className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 py-3 backdrop-blur-md"
          style={{
            backgroundColor: "rgba(26, 10, 46, 0.7)",
            borderBottom: "1px solid rgba(255, 107, 157, 0.2)",
          }}
        >
          {/* Script signature */}
          <span
            className="text-lg sm:text-xl text-[#FF6B9D] shrink-0 cursor-none"
            style={{ fontFamily: "var(--font-pacifico), cursive" }}
            onClick={() => scrollTo("hero")}
          >
            Pablo
          </span>

          <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto scrollbar-hide ml-4">
            {sections.map(({ id, key }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="font-mono text-xs sm:text-sm text-[#FFF0F5]/60 hover:text-[#FF6B9D] cursor-none whitespace-nowrap transition-colors"
                style={{ textDecorationColor: "transparent" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.textDecoration = "underline";
                  e.currentTarget.style.textDecorationColor = "#FF6B9D";
                  e.currentTarget.style.textShadow = "0 0 8px rgba(255, 107, 157, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.textDecoration = "none";
                  e.currentTarget.style.textShadow = "none";
                }}
              >
                {t(key)}
              </button>
            ))}
          </div>

          <button
            onClick={() => router.push(`/${otherLocale}`)}
            className="font-mono text-xs sm:text-sm text-[#FF6B9D] cursor-none ml-2 shrink-0 hover:text-[#7DF9FF]"
            style={{ textShadow: "0 0 8px rgba(255, 107, 157, 0.4)" }}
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
git add src/components/retro-citypop/navbar.tsx
git commit -m "feat(retro-citypop): add semi-transparent navbar with script signature"
```

---

### Task 6: Retro Sun + Hero

**Files:**
- Create: `src/components/retro-citypop/retro-sun.tsx`
- Create: `src/components/retro-citypop/hero.tsx`

- [ ] **Step 1: Create retro-sun.tsx**

```tsx
"use client";

export function RetroSun() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[60vw] max-w-[600px] aspect-square pointer-events-none">
      <div
        className="w-full h-1/2 rounded-t-full overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #FF9A5C 0%, #FF6B9D 50%, #C77DFF 100%)",
        }}
      >
        {/* Horizontal stripe cutouts */}
        {[0.55, 0.65, 0.73, 0.80, 0.86, 0.91].map((pos, i) => (
          <div
            key={i}
            className="absolute left-0 right-0"
            style={{
              top: `${pos * 100}%`,
              height: `${(i + 1) * 1.5}%`,
              backgroundColor: "#1a0a2e",
            }}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create hero.tsx**

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { RetroSun } from "./retro-sun";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-[#FF6B9D] opacity-50 animate-pulse">
        Loading terminal...
      </div>
    ),
  }
);

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section id="hero" className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-16 lg:px-24 pt-20 sm:pt-0 overflow-hidden">
      {/* Retro sun behind everything */}
      <RetroSun />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Name with chrome effect */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl rc-chrome-text leading-tight"
            style={{ fontFamily: "var(--font-pacifico), cursive" }}
          >
            {t("name")}
          </h1>

          {/* Role with cyan glow */}
          <div className="mt-4 sm:mt-6 font-mono text-base sm:text-lg md:text-xl text-[#7DF9FF]" style={{ textShadow: "0 0 10px rgba(125, 249, 255, 0.5)" }}>
            シティポップ · {roles[0]}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[250px] sm:h-[350px] md:h-[500px]"
        >
          <Terminal3D
            colors={{
              primary: "#FF6B9D",
              accent: "#C77DFF",
              screenColor: "#1a0a2e",
              screenEmissive: "#2a0a3e",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#FF6B9D] text-xl rc-glow-pulse">
        ▼
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/retro-citypop/retro-sun.tsx src/components/retro-citypop/hero.tsx
git commit -m "feat(retro-citypop): add retro sun and hero with chrome text"
```

---

### Task 7: Services

**Files:**
- Create: `src/components/retro-citypop/services.tsx`

- [ ] **Step 1: Create services with vinyl card aesthetic**

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const ICONS: Record<string, React.ReactNode> = {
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
    <section id="services" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl rc-chrome-text mb-8 sm:mb-16"
          style={{ fontFamily: "var(--font-pacifico), cursive" }}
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
              className="rc-glow-border rounded-lg p-5 sm:p-8 backdrop-blur-sm cursor-none"
              style={{
                backgroundColor: "rgba(30, 15, 60, 0.6)",
                animation: `float 6s ease-in-out ${i * 0.5}s infinite`,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="mb-4 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255, 154, 92, 0.15)", color: "#FF9A5C", boxShadow: "0 0 15px rgba(255, 154, 92, 0.3)" }}>
                {ICONS[service.icon]}
              </div>
              <h3
                className="text-xl rc-chrome-text mb-3"
                style={{ fontFamily: "var(--font-pacifico), cursive" }}
              >
                {t(`${service.key}.title`)}
              </h3>
              <p className="font-mono text-sm leading-relaxed text-[#FFF0F5]/50">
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
git add src/components/retro-citypop/services.tsx
git commit -m "feat(retro-citypop): add services with vinyl card aesthetic"
```

---

### Task 8: Tech Stack (Equalizer)

**Files:**
- Create: `src/components/retro-citypop/tech-stack.tsx`

- [ ] **Step 1: Create the equalizer visualization**

```tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { TECH_NODES } from "@/lib/constants";

const CATEGORIES = ["framework", "database", "devops", "testing", "monitoring", "ai"] as const;

const CATEGORY_LABELS: Record<string, string> = {
  framework: "Frameworks",
  database: "Databases",
  devops: "DevOps",
  testing: "Testing",
  monitoring: "Monitoring",
  ai: "AI / ML",
};

function getBarHeight(name: string): number {
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 40 + (hash % 60);
}

export function TechStack() {
  const t = useTranslations("techStack");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section id="tech-stack" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl rc-chrome-text mb-8 sm:mb-16"
          style={{ fontFamily: "var(--font-pacifico), cursive" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="relative border-t border-b border-[#FF6B9D]/20 py-8 sm:py-12">
          {/* Scanlines overlay */}
          <div className="absolute inset-0 rc-scanlines" />

          <div className="space-y-10">
            {CATEGORIES.map((category) => {
              const techs = TECH_NODES.filter((n) => n.category === category);
              if (techs.length === 0) return null;

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div
                    className="text-sm mb-4 text-[#FF9A5C]"
                    style={{ fontFamily: "var(--font-pacifico), cursive" }}
                  >
                    {CATEGORY_LABELS[category]}
                  </div>

                  <div className="flex items-end gap-1 sm:gap-2 h-[120px] sm:h-[160px] overflow-x-auto scrollbar-hide pb-6">
                    {techs.map((node, i) => {
                      const height = getBarHeight(node.name);
                      const isHovered = hoveredTech === node.name;

                      return (
                        <div
                          key={node.name}
                          className="flex flex-col items-center cursor-none shrink-0"
                          onMouseEnter={() => setHoveredTech(node.name)}
                          onMouseLeave={() => setHoveredTech(null)}
                        >
                          {/* Hover label */}
                          {isHovered && (
                            <div className="font-mono text-xs text-[#7DF9FF] mb-1 whitespace-nowrap" style={{ textShadow: "0 0 5px rgba(125, 249, 255, 0.5)" }}>
                              {node.name}
                            </div>
                          )}

                          {/* Bar */}
                          <motion.div
                            className="w-3 sm:w-4 rounded-t-sm rc-eq-pulse"
                            style={{
                              height: `${height}%`,
                              background: isHovered
                                ? "#7DF9FF"
                                : `linear-gradient(180deg, #C77DFF 0%, #FF9A5C 50%, #FF6B9D 100%)`,
                              boxShadow: isHovered
                                ? "0 0 10px rgba(125, 249, 255, 0.5)"
                                : "0 0 5px rgba(255, 107, 157, 0.2)",
                              animationDelay: `${i * 0.1}s`,
                            }}
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.03, duration: 0.5 }}
                          />

                          {/* Name */}
                          <div
                            className="font-mono text-[8px] sm:text-[10px] mt-1 origin-top-left whitespace-nowrap"
                            style={{
                              color: isHovered ? "#7DF9FF" : "rgba(255, 240, 245, 0.4)",
                              transform: "rotate(-45deg)",
                              width: "50px",
                            }}
                          >
                            {node.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/retro-citypop/tech-stack.tsx
git commit -m "feat(retro-citypop): add equalizer tech stack visualization"
```

---

### Task 9: Portfolio (Vinyl Collection)

**Files:**
- Create: `src/components/retro-citypop/portfolio.tsx`

- [ ] **Step 1: Create the vinyl portfolio**

```tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

function VinylDisc() {
  return (
    <div
      className="absolute top-1/2 -translate-y-1/2 right-0 w-[80%] aspect-square rounded-full"
      style={{
        background: `
          radial-gradient(circle at 50% 50%,
            #1a1a1a 20%,
            transparent 20.5%,
            transparent 23%,
            #222 23.5%,
            #222 24%,
            transparent 24.5%,
            transparent 30%,
            #1a1a1a 30.5%,
            #1a1a1a 31%,
            transparent 31.5%,
            transparent 40%,
            #222 40.5%,
            #222 41%,
            transparent 41.5%,
            transparent 55%,
            #1a1a1a 55.5%,
            #1a1a1a 56%,
            transparent 56.5%
          ),
          linear-gradient(135deg, #111 0%, #333 50%, #111 100%)
        `,
        border: "1px solid rgba(255, 107, 157, 0.1)",
      }}
    >
      {/* Center label */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25%] aspect-square rounded-full" style={{ background: "linear-gradient(135deg, #FF6B9D, #FF9A5C)" }} />
    </div>
  );
}

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl rc-chrome-text mb-8 sm:mb-16"
          style={{ fontFamily: "var(--font-pacifico), cursive" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, i) => (
            <VinylCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VinylCard({ project, index }: { project: typeof PROJECTS[number]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block cursor-none group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden" style={{ border: "2px solid", borderImage: "linear-gradient(135deg, #FF6B9D, #C77DFF) 1" }}>
        {/* Album cover (square crop) */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-top transition-transform duration-500"
            style={{ transform: isHovered ? "rotate(2deg) scale(1.05)" : "none" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Vinyl disc sliding out on hover */}
          <div
            className="absolute inset-0 transition-transform duration-500"
            style={{ transform: isHovered ? "translateX(20%)" : "translateX(100%)" }}
          >
            <VinylDisc />
          </div>
        </div>

        {/* Project name */}
        <div className="p-3 sm:p-4" style={{ backgroundColor: "rgba(26, 10, 46, 0.8)" }}>
          <h3
            className="text-lg sm:text-xl text-[#FF6B9D]"
            style={{ fontFamily: "var(--font-pacifico), cursive", textShadow: "0 0 10px rgba(255, 107, 157, 0.4)" }}
          >
            {project.name}
          </h3>
        </div>
      </div>
    </motion.a>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/retro-citypop/portfolio.tsx
git commit -m "feat(retro-citypop): add vinyl collection portfolio"
```

---

### Task 10: Contact (Neon Signs)

**Files:**
- Create: `src/components/retro-citypop/contact.tsx`

- [ ] **Step 1: Create the neon sign contact**

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const LINKS = [
  { label: "WhatsApp", href: CONTACT.whatsapp, neonClass: "rc-neon-pink" },
  { label: "Email", href: `mailto:${CONTACT.email}`, neonClass: "rc-neon-cyan" },
  { label: "GitHub", href: CONTACT.github, neonClass: "rc-neon-violet" },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl mb-4 rc-neon-pink text-[#FF6B9D]"
          style={{ fontFamily: "var(--font-pacifico), cursive" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <motion.p
          className="font-mono text-sm sm:text-base text-[#FFF0F5]/50 mb-10 sm:mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {t("subtitle")}
        </motion.p>

        <div className="flex flex-col items-center gap-8 sm:gap-12">
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-2xl sm:text-4xl md:text-5xl cursor-none rc-neon-flicker ${link.neonClass}`}
              style={{ fontFamily: "var(--font-pacifico), cursive" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              {link.label}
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
git add src/components/retro-citypop/contact.tsx
git commit -m "feat(retro-citypop): add neon sign contact section"
```

---

### Task 11: Page Composition

**Files:**
- Modify: `src/components/retro-citypop/page.tsx`

- [ ] **Step 1: Rewrite page to compose all sections**

```tsx
"use client";

import dynamic from "next/dynamic";
import "@/app/retro-citypop.css";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";
import { PerspectiveGrid } from "./perspective-grid";

const KatakanaParticles = dynamic(() => import("./katakana-particles").then((m) => m.KatakanaParticles), { ssr: false });
const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function RetroCitypopPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(180deg, #1a0a2e 0%, #0d0533 100%)",
        color: "#FFF0F5",
      }}
    >
      <CustomCursor />
      <PerspectiveGrid />
      <KatakanaParticles />
      <Navbar />
      <main className="relative z-[1]">
        <Hero />
        <Services />
        <TechStack />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}
```

- [ ] **Step 2: Verify compilation and build**

```bash
npx tsc --noEmit
npm run build 2>&1 | tail -20
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(retro-citypop): compose full theme page"
```
