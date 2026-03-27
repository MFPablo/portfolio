# Glitch Terminal Theme — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Glitch Terminal theme — a corrupted terminal OS aesthetic with scanlines, matrix rain, chromatic aberration, and every section styled as terminal processes/output.

**Architecture:** Create all section components inside `src/components/glitch-terminal/`, each with a unique terminal-inspired layout. Add a theme-specific CSS file. The page composes sections with matrix rain background, scanlines overlay, and a block cursor. Uses shared data from `src/lib/constants.ts` and translations from `messages/*.json`.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS v4, Framer Motion, next-intl

**Spec:** `docs/superpowers/specs/2026-03-27-theme-isolation-design.md` (Glitch Terminal section, lines 125–184)

---

## File Structure

```
src/components/glitch-terminal/
  page.tsx              — composes all sections + global effects
  navbar.tsx            — terminal prompt navbar
  hero.tsx              — glitching typewriter name + terminal 3D
  services.tsx          — running processes with progress bars
  tech-stack.tsx        — ls -la table with hover details
  portfolio.tsx         — tiling terminal windows with CRT filter
  contact.tsx           — cat contact.json output
  matrix-rain.tsx       — falling matrix characters background
  custom-cursor.tsx     — green blinking block cursor
src/app/
  glitch-terminal.css   — theme-specific styles (scanlines, glitch, CRT)
```

---

### Task 1: Glitch Terminal CSS

**Files:**
- Create: `src/app/glitch-terminal.css`

- [ ] **Step 1: Create the theme CSS file**

```css
/* Glitch Terminal theme styles */

/* Scanlines overlay */
.gt-scanlines {
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 255, 65, 0.03) 2px,
    rgba(0, 255, 65, 0.03) 4px
  );
  pointer-events: none;
  z-index: 2;
}

/* Chromatic aberration / glitch text */
@keyframes gt-glitch {
  0%, 100% { text-shadow: -2px 0 #ff00ff, 2px 0 #00ff41; }
  25% { text-shadow: 2px 0 #ff00ff, -2px 0 #00ff41; }
  50% { text-shadow: -1px 2px #ff00ff, 1px -2px #00ff41; }
  75% { text-shadow: 1px -1px #ff00ff, -1px 1px #00ff41; }
}

.gt-glitch-text {
  animation: gt-glitch 0.3s ease-in-out infinite alternate;
}

/* Glitch flicker for navbar border */
@keyframes gt-border-flicker {
  0%, 92%, 100% { border-bottom-color: #00ff41; transform: translateX(0); }
  93% { border-bottom-color: #ff00ff; transform: translateX(-2px); }
  95% { border-bottom-color: #00ff41; transform: translateX(1px); }
  97% { border-bottom-color: #ff00ff; transform: translateX(-1px); }
}

.gt-border-flicker {
  animation: gt-border-flicker 4s ease-in-out infinite;
}

/* CRT green tint filter for images */
.gt-crt-filter {
  filter: hue-rotate(90deg) brightness(0.8) contrast(1.3) saturate(1.5);
}

/* Terminal window flicker on hover */
@keyframes gt-flicker {
  0%, 100% { opacity: 1; }
  10% { opacity: 0.85; }
  20% { opacity: 1; }
  30% { opacity: 0.9; }
  50% { opacity: 1; }
  70% { opacity: 0.88; }
  80% { opacity: 1; }
}

.gt-flicker:hover {
  animation: gt-flicker 0.5s ease-in-out infinite;
}

/* Progress bar fill animation */
@keyframes gt-fill {
  from { width: 0%; }
  to { width: 100%; }
}

.gt-progress-fill {
  animation: gt-fill 1.5s ease-out forwards;
}

/* Blinking text */
@keyframes gt-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.gt-blink {
  animation: gt-blink 1s step-end infinite;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/glitch-terminal.css
git commit -m "feat(glitch-terminal): add theme-specific CSS"
```

---

### Task 2: Matrix Rain Background

**Files:**
- Create: `src/components/glitch-terminal/matrix-rain.tsx`

- [ ] **Step 1: Create the matrix rain component**

Matrix characters falling in columns across the screen. Uses Framer Motion for animation. Each character is positioned in a column and falls with a staggered delay.

```tsx
"use client";

import { motion } from "framer-motion";

const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";

function RainDrop({ column, index }: { column: number; index: number }) {
  const hash = ((column * 31 + index) * 2654435761) >>> 0;
  const char = CHARS[hash % CHARS.length];
  const duration = ((hash * 13) % 8) + 4;
  const delay = ((hash * 17) % 10);
  const fontSize = (hash % 3) + 10;
  const opacity = 0.3 + (hash % 5) * 0.1;

  return (
    <motion.div
      className="absolute font-mono"
      style={{
        left: `${column * 2.5}%`,
        fontSize: `${fontSize}px`,
        color: `rgba(0, 255, 65, ${opacity})`,
        textShadow: "0 0 8px rgba(0, 255, 65, 0.5)",
      }}
      initial={{ y: "-5vh", opacity: 0 }}
      animate={{
        y: "110vh",
        opacity: [0, 0.9, 0.9, 0],
      }}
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

export function MatrixRain() {
  const columns = 40;
  const dropsPerColumn = 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: columns * dropsPerColumn }, (_, i) => (
        <RainDrop
          key={i}
          column={i % columns}
          index={Math.floor(i / columns)}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/glitch-terminal/matrix-rain.tsx
git commit -m "feat(glitch-terminal): add matrix rain background"
```

---

### Task 3: Custom Cursor (Block Cursor)

**Files:**
- Create: `src/components/glitch-terminal/custom-cursor.tsx`

- [ ] **Step 1: Create the block cursor component**

A green blinking rectangle that follows the mouse.

```tsx
"use client";

import { useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="pointer-events-none fixed z-[101] w-3 h-5 -translate-x-1/2 -translate-y-1/2 gt-blink"
      style={{
        left: cursorX,
        top: cursorY,
        backgroundColor: "#00ff41",
        opacity: 0.8,
      }}
    />
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/glitch-terminal/custom-cursor.tsx
git commit -m "feat(glitch-terminal): add block cursor"
```

---

### Task 4: Navbar

**Files:**
- Create: `src/components/glitch-terminal/navbar.tsx`

- [ ] **Step 1: Create the terminal prompt navbar**

Fixed line at top: `root@pablo:~$` followed by section links as commands. Monospace green, no background. Bottom border with glitch flicker.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

const NAV_COMMANDS = [
  { section: "hero", command: "cd ~" },
  { section: "services", command: "cd /services" },
  { section: "tech-stack", command: "cd /stack" },
  { section: "portfolio", command: "cd /portfolio" },
  { section: "contact", command: "cd /contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.startsWith("/en") ? "en" : "es";
  const otherLocale = currentLocale === "es" ? "en" : "es";

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center gap-2 px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm border-b border-[#00ff41] gt-border-flicker overflow-x-auto scrollbar-hide">
      <span className="text-[#00ff41] shrink-0 hidden sm:inline">root@pablo:~$</span>
      <span className="text-[#00ff41] shrink-0 sm:hidden">$</span>

      {NAV_COMMANDS.map(({ section, command }) => (
        <button
          key={section}
          onClick={() => scrollTo(section)}
          className="text-[#00ff41] hover:text-[#ff00ff] transition-colors cursor-none whitespace-nowrap opacity-70 hover:opacity-100"
        >
          {command}
        </button>
      ))}

      <button
        onClick={() => router.push(`/${otherLocale}`)}
        className="ml-auto text-[#ff00ff] cursor-none shrink-0 hover:text-[#00ff41]"
      >
        [{otherLocale.toUpperCase()}]
      </button>
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/glitch-terminal/navbar.tsx
git commit -m "feat(glitch-terminal): add terminal prompt navbar"
```

---

### Task 5: Hero

**Files:**
- Create: `src/components/glitch-terminal/hero.tsx`

- [ ] **Step 1: Create the hero with glitching typewriter**

Full black screen. Name types character by character with random glitch interruptions. Role typed below. Terminal 3D beside it. `[scroll down]` blinking at bottom.

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-[#00ff41] opacity-50 animate-pulse">
        Loading terminal...
      </div>
    ),
  }
);

const GLITCH_CHARS = "!@#$%^&*()_+-=[]{}|;':\",./<>?~`0123456789ABCDEF";

function GlitchTypewriter({ text, startDelay = 0 }: { text: string; startDelay?: number }) {
  const [display, setDisplay] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(timer);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;

    let currentIndex = 0;
    let glitchCount = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const typeNext = () => {
      if (currentIndex >= text.length) return;

      const shouldGlitch = Math.random() < 0.3 && currentIndex > 0;

      if (shouldGlitch && glitchCount < 3) {
        glitchCount++;
        // Show glitched char
        const glitchChar = GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
        setDisplay(text.substring(0, currentIndex) + glitchChar);

        // Fix it after a short delay
        const fixTimer = setTimeout(() => {
          currentIndex++;
          setDisplay(text.substring(0, currentIndex));
          const nextTimer = setTimeout(typeNext, 60 + Math.random() * 40);
          timers.push(nextTimer);
        }, 80);
        timers.push(fixTimer);
      } else {
        currentIndex++;
        setDisplay(text.substring(0, currentIndex));
        const nextTimer = setTimeout(typeNext, 60 + Math.random() * 40);
        timers.push(nextTimer);
      }
    };

    const startTimer = setTimeout(typeNext, 100);
    timers.push(startTimer);

    return () => timers.forEach(clearTimeout);
  }, [started, text]);

  return (
    <span>
      {display}
      <span className="gt-blink">█</span>
    </span>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [showRole, setShowRole] = useState(false);

  // Start role after name finishes typing (~2s)
  useEffect(() => {
    const timer = setTimeout(() => setShowRole(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Cycle through roles with typewriter
  useEffect(() => {
    if (!showRole) return;

    let charIndex = 0;
    const currentRole = roles[roleIndex];
    const timers: ReturnType<typeof setTimeout>[] = [];

    const typeRole = () => {
      if (charIndex >= currentRole.length) {
        // Wait, then clear and move to next
        const waitTimer = setTimeout(() => {
          setRoleText("");
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2500);
        timers.push(waitTimer);
        return;
      }
      charIndex++;
      setRoleText(currentRole.substring(0, charIndex));
      const nextTimer = setTimeout(typeRole, 50);
      timers.push(nextTimer);
    };

    const startTimer = setTimeout(typeRole, 300);
    timers.push(startTimer);

    return () => timers.forEach(clearTimeout);
  }, [showRole, roleIndex, roles]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-16 lg:px-24 pt-12 sm:pt-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto">
        <div>
          <h1 className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#00ff41] gt-glitch-text leading-tight">
            <GlitchTypewriter text={t("name")} />
          </h1>
          {showRole && (
            <div className="mt-4 sm:mt-6 font-mono text-base sm:text-lg md:text-xl text-[#00ff41] opacity-80">
              <span className="text-[#ff00ff]">&gt;</span> role: {roleText}
              <span className="gt-blink">_</span>
            </div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[250px] sm:h-[350px] md:h-[500px]"
        >
          <Terminal3D
            colors={{
              primary: "#00ff41",
              accent: "#ff00ff",
              screenColor: "#0a0a0a",
              screenEmissive: "#001a00",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-[#00ff41] opacity-50 gt-blink">
        [scroll down]
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/glitch-terminal/hero.tsx
git commit -m "feat(glitch-terminal): add hero with glitching typewriter"
```

---

### Task 6: Services (Running Processes)

**Files:**
- Create: `src/components/glitch-terminal/services.tsx`

- [ ] **Step 1: Create the services component**

Services displayed as running processes with PID, name, progress bars that animate on scroll.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const PIDS = ["001", "002", "003", "004"];

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="space-y-0">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.key}
              className="py-6 border-b border-[#00ff41]/10 last:border-b-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Process header */}
              <div className="font-mono text-sm sm:text-base mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[#ff00ff] gt-glitch-text">[PID {PIDS[i]}]</span>
                <span className="text-[#00ff41] gt-glitch-text">{service.key}</span>
                <span className="text-[#00ff41]/50">—</span>
                <span className="text-[#00ff41]">RUNNING</span>

                {/* Progress bar */}
                <motion.span
                  className="inline-block font-mono text-[#00ff41]"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <span className="text-[#00ff41]/30">{"[          ]"}</span>
                  <motion.span
                    className="absolute font-mono text-[#00ff41]"
                    style={{ marginLeft: "-11ch" }}
                    variants={{
                      hidden: { width: "0ch" },
                      visible: { width: "10ch" },
                    }}
                    transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                  >
                    {"[██████████"}
                  </motion.span>
                </motion.span>
                <span className="text-[#00ff41]">100%</span>
              </div>

              {/* Process title & description */}
              <div className="font-mono text-sm pl-2 border-l border-[#00ff41]/20 ml-1">
                <div className="text-white mb-1">{t(`${service.key}.title`)}</div>
                <div className="text-[#00ff41]/60">
                  <span className="text-[#00ff41]/40">&gt;</span> {t(`${service.key}.description`)}
                </div>
              </div>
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
git add src/components/glitch-terminal/services.tsx
git commit -m "feat(glitch-terminal): add services as running processes"
```

---

### Task 7: Tech Stack (ls -la Table)

**Files:**
- Create: `src/components/glitch-terminal/tech-stack.tsx`

- [ ] **Step 1: Create the tech stack component**

Monospace table styled as `ls -la` output. Hover reveals related technologies.

```tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { TECH_NODES, TECH_CONNECTIONS } from "@/lib/constants";

function getPermissions(category: string): string {
  switch (category) {
    case "framework": return "drwxr-xr-x";
    case "database":  return "-rw-r--r--";
    case "devops":    return "drwx------";
    case "testing":   return "-rwxr-xr-x";
    case "monitoring": return "-rw-r-----";
    case "ai":        return "drwxrwxr-x";
    default:          return "-rw-r--r--";
  }
}

function getRelatedTechs(name: string): string[] {
  return TECH_CONNECTIONS
    .filter((c) => c.from === name || c.to === name)
    .map((c) => (c.from === name ? c.to : c.from));
}

export function TechStack() {
  const t = useTranslations("techStack");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const related = hoveredTech ? getRelatedTechs(hoveredTech) : [];

  return (
    <section id="tech-stack" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        {/* Terminal header */}
        <div className="font-mono text-xs sm:text-sm text-[#00ff41]/50 mb-2">
          $ ls -la /usr/local/stack/
        </div>
        <div className="font-mono text-xs text-[#00ff41]/30 mb-4">
          total {TECH_NODES.length}
        </div>

        {/* Table */}
        <motion.div
          className="overflow-x-auto scrollbar-hide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="min-w-[500px]">
            {TECH_NODES.map((node, i) => {
              const isHovered = hoveredTech === node.name;
              const isRelated = related.includes(node.name);

              return (
                <div key={node.name}>
                  <motion.div
                    className="font-mono text-xs sm:text-sm py-1 px-2 flex gap-2 sm:gap-4 cursor-none transition-colors"
                    style={{
                      color: isHovered ? "#ff00ff" : isRelated ? "#00ff41" : "rgba(0, 255, 65, 0.6)",
                      backgroundColor: isHovered ? "rgba(0, 255, 65, 0.05)" : "transparent",
                    }}
                    onMouseEnter={() => setHoveredTech(node.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.02 }}
                  >
                    <span className="w-[10ch] shrink-0 hidden sm:inline">{getPermissions(node.category)}</span>
                    <span className="w-[5ch] shrink-0">pablo</span>
                    <span className="w-[5ch] shrink-0">staff</span>
                    <span className="flex-1">{node.name}</span>
                  </motion.div>

                  {/* Hover detail: show related techs */}
                  {isHovered && related.length > 0 && (
                    <motion.div
                      className="font-mono text-xs py-1 px-2 ml-4 sm:ml-8 text-[#00ff41]/50"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.15 }}
                    >
                      $ cat dependencies.json → [{related.join(", ")}]
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/glitch-terminal/tech-stack.tsx
git commit -m "feat(glitch-terminal): add tech stack as ls -la table"
```

---

### Task 8: Portfolio (Tiling Terminal Windows)

**Files:**
- Create: `src/components/glitch-terminal/portfolio.tsx`

- [ ] **Step 1: Create the portfolio component**

Terminal windows in a tiling WM style with CRT green filter on screenshots. Hover causes flicker.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

const OFFSETS = [
  { x: 0, y: 0, rotate: -0.5 },
  { x: 8, y: -4, rotate: 0.3 },
  { x: -4, y: 8, rotate: -0.2 },
  { x: 12, y: 4, rotate: 0.4 },
  { x: -8, y: -8, rotate: -0.3 },
  { x: 4, y: 12, rotate: 0.2 },
];

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, i) => {
            const offset = OFFSETS[i % OFFSETS.length];

            return (
              <motion.a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block cursor-none gt-flicker"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.rotate}deg)`,
                }}
              >
                <div className="border border-[#00ff41]/30 bg-black overflow-hidden">
                  {/* Title bar */}
                  <div className="flex items-center gap-2 px-3 py-1.5 border-b border-[#00ff41]/20 font-mono text-xs">
                    <span className="text-[#ff00ff]">[x]</span>
                    <span className="text-[#00ff41]/40">[_]</span>
                    <span className="text-[#00ff41]/40">[□]</span>
                    <span className="text-[#00ff41] ml-2 flex-1 truncate">{project.name}</span>
                  </div>

                  {/* Screenshot with CRT filter */}
                  <div className="relative aspect-video">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover object-top gt-crt-filter"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Scanlines on top of image */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.15) 2px, rgba(0, 0, 0, 0.15) 4px)",
                      }}
                    />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/glitch-terminal/portfolio.tsx
git commit -m "feat(glitch-terminal): add portfolio with tiling terminal windows"
```

---

### Task 9: Contact (cat contact.json)

**Files:**
- Create: `src/components/glitch-terminal/contact.tsx`

- [ ] **Step 1: Create the contact component**

Rendered as terminal JSON output with clickable values.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const CONTACT_ENTRIES = [
  { key: "whatsapp", value: CONTACT.whatsapp.replace("https://wa.me/", "+"), href: CONTACT.whatsapp, label: "WhatsApp" },
  { key: "email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, label: "Email" },
  { key: "github", value: "mfpablo", href: CONTACT.github, label: "GitHub" },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <motion.div
          className="font-mono text-sm sm:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Prompt */}
          <div className="text-[#00ff41]/50 mb-4">$ cat contact.json</div>

          {/* JSON output */}
          <div className="text-[#00ff41]">
            <div className="text-[#00ff41]/60">{"{"}</div>

            {CONTACT_ENTRIES.map((entry, i) => (
              <div key={entry.key} className="pl-4 sm:pl-8 py-1">
                <span className="text-[#ff00ff]">&quot;{entry.key}&quot;</span>
                <span className="text-[#00ff41]/40">: </span>
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00ff41] hover:text-white hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.8)] transition-all cursor-none"
                >
                  &quot;{entry.value}&quot;
                </a>
                {i < CONTACT_ENTRIES.length - 1 && <span className="text-[#00ff41]/40">,</span>}
              </div>
            ))}

            <div className="text-[#00ff41]/60">{"}"}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/glitch-terminal/contact.tsx
git commit -m "feat(glitch-terminal): add contact as cat contact.json"
```

---

### Task 10: Page Composition and Integration

**Files:**
- Modify: `src/components/glitch-terminal/page.tsx` (replace placeholder)

- [ ] **Step 1: Rewrite the page to compose all sections**

```tsx
"use client";

import dynamic from "next/dynamic";
import "@/app/glitch-terminal.css";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";

const MatrixRain = dynamic(() => import("./matrix-rain").then((m) => m.MatrixRain), { ssr: false });
const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function GlitchTerminalPage() {
  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono">
      <CustomCursor />
      <MatrixRain />
      <div className="gt-scanlines" />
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

- [ ] **Step 2: Verify compilation**

Run: `npx tsc --noEmit`

- [ ] **Step 3: Verify build**

Run: `npm run build 2>&1 | tail -20`

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(glitch-terminal): compose full theme page"
```
