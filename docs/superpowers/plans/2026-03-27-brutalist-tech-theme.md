# Brutalist Tech Theme — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Brutalist Tech theme — anti-design with alternating black/white blocks, giant Anton typography, thick borders, instant hover states, no border-radius, no gradients, no particles.

**Architecture:** Create all section components inside `src/components/brutalist-tech/`, each with alternating background colors (white/black) per section. Add a theme-specific CSS file for marquee animations. The page composes sections with a crosshair cursor. Uses shared data from `src/lib/constants.ts` and translations.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS v4, Framer Motion, next-intl

**Spec:** `docs/superpowers/specs/2026-03-27-theme-isolation-design.md` (Brutalist Tech section, lines 187–229)

---

## File Structure

```
src/components/brutalist-tech/
  page.tsx              — composes all sections
  navbar.tsx            — opaque sticky bar with pipe-separated links
  hero.tsx              — oversized name overflowing viewport + terminal
  services.tsx          — misaligned 2x2 grid with instant red hover
  tech-stack.tsx        — dual marquee rows of tech names
  portfolio.tsx         — full-bleed stacked screenshots with mix-blend-mode
  contact.tsx           — giant stacked links with thick borders
  custom-cursor.tsx     — crosshair cursor that inverts color per section
src/app/
  brutalist-tech.css    — marquee animation + brutalist overrides
```

---

### Task 1: Brutalist Tech CSS

**Files:**
- Create: `src/app/brutalist-tech.css`

- [ ] **Step 1: Create the theme CSS file**

```css
/* Brutalist Tech theme styles */

/* Marquee animation - scrolls content horizontally */
@keyframes bt-marquee-left {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes bt-marquee-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}

.bt-marquee-left {
  animation: bt-marquee-left 30s linear infinite;
}

.bt-marquee-right {
  animation: bt-marquee-right 30s linear infinite;
}

/* Override all border-radius within brutalist theme */
.bt-no-radius,
.bt-no-radius * {
  border-radius: 0 !important;
}

/* Kill all transitions within brutalist theme */
.bt-instant,
.bt-instant * {
  transition-duration: 0s !important;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/brutalist-tech.css
git commit -m "feat(brutalist-tech): add theme-specific CSS"
```

---

### Task 2: Custom Cursor (Crosshair)

**Files:**
- Create: `src/components/brutalist-tech/custom-cursor.tsx`

- [ ] **Step 1: Create the crosshair cursor**

Thick crosshair that inverts color based on section background. Reads cursor Y position and checks which section it's over.

```tsx
"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const colorRef = useRef("#000000");
  const divRef = useRef<HTMLDivElement>(null);

  const updateColor = useCallback((y: number) => {
    const sections = document.querySelectorAll("section");
    let onDark = false;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (y >= rect.top && y <= rect.bottom) {
        const bg = getComputedStyle(section).backgroundColor;
        // Check if section is dark (black background)
        onDark = bg === "rgb(0, 0, 0)" || section.classList.contains("bg-black");
        break;
      }
    }
    const newColor = onDark ? "#ffffff" : "#000000";
    if (newColor !== colorRef.current) {
      colorRef.current = newColor;
      if (divRef.current) {
        const lines = divRef.current.querySelectorAll(".crosshair-line");
        lines.forEach((line) => {
          (line as HTMLElement).style.backgroundColor = newColor;
        });
      }
    }
  }, []);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      updateColor(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [cursorX, cursorY, updateColor]);

  return (
    <div ref={divRef}>
      {/* Horizontal line */}
      <motion.div
        className="pointer-events-none fixed z-[101] -translate-x-1/2 -translate-y-1/2 crosshair-line"
        style={{
          left: cursorX,
          top: cursorY,
          width: "24px",
          height: "2px",
          backgroundColor: "#000000",
        }}
      />
      {/* Vertical line */}
      <motion.div
        className="pointer-events-none fixed z-[101] -translate-x-1/2 -translate-y-1/2 crosshair-line"
        style={{
          left: cursorX,
          top: cursorY,
          width: "2px",
          height: "24px",
          backgroundColor: "#000000",
        }}
      />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/brutalist-tech/custom-cursor.tsx
git commit -m "feat(brutalist-tech): add crosshair cursor with section color inversion"
```

---

### Task 3: Navbar

**Files:**
- Create: `src/components/brutalist-tech/navbar.tsx`

- [ ] **Step 1: Create the brutalist navbar**

Opaque sticky bar. Links in Anton uppercase separated by pipes. Hover: instant red bg, white text. Language toggle is a red square.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

const sections = [
  { id: "hero", key: "home" },
  { id: "services", key: "services" },
  { id: "tech-stack", key: "techStack" },
  { id: "portfolio", key: "portfolio" },
  { id: "contact", key: "contact" },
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
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 py-3 bg-white border-b-[3px] border-black"
      style={{ fontFamily: "var(--font-anton), sans-serif" }}
    >
      <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
        {sections.map(({ id, key }, i) => (
          <span key={id} className="flex items-center">
            {i > 0 && <span className="text-black/30 mx-1 sm:mx-2 text-sm">|</span>}
            <button
              onClick={() => scrollTo(id)}
              className="uppercase text-xs sm:text-sm tracking-[0.15em] text-black cursor-none whitespace-nowrap px-1 sm:px-2 py-1 hover:bg-[#ff0000] hover:text-white"
              style={{ transition: "none" }}
            >
              {t(key)}
            </button>
          </span>
        ))}
      </div>

      <button
        onClick={() => router.push(`/${otherLocale}`)}
        className="w-8 h-8 bg-[#ff0000] text-white flex items-center justify-center cursor-none uppercase text-xs font-mono shrink-0 hover:bg-black"
        style={{ transition: "none" }}
      >
        {otherLocale.toUpperCase()}
      </button>
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/brutalist-tech/navbar.tsx
git commit -m "feat(brutalist-tech): add opaque navbar with pipe separators"
```

---

### Task 4: Hero (White Block)

**Files:**
- Create: `src/components/brutalist-tech/hero.tsx`

- [ ] **Step 1: Create the hero**

Name in Anton at absurdly large size, overflows right edge. Role in small monospace, flush left. Terminal 3D below with 4px black border.

```tsx
"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-black/30">
        Loading...
      </div>
    ),
  }
);

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section id="hero" className="bg-white text-black min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      <div className="px-4 sm:px-6 md:px-16 lg:px-24 py-12 sm:py-20">
        {/* Name — deliberately oversized, overflows right */}
        <h1
          className="text-[15vw] sm:text-[12vw] md:text-[10vw] leading-[0.85] uppercase tracking-[0.1em] whitespace-nowrap"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("name")}
        </h1>

        {/* Role — small monospace, flush left */}
        <p className="font-mono text-sm sm:text-base mt-4 text-black/60">
          {roles.join(" / ")}
        </p>
      </div>

      {/* Terminal — full width, 4px black border */}
      <div className="mx-4 sm:mx-6 md:mx-16 lg:mx-24 mb-8 border-4 border-black h-[300px] sm:h-[400px]">
        <Terminal3D
          colors={{
            primary: "#ff0000",
            accent: "#0000ff",
            screenColor: "#1a1a1a",
            screenEmissive: "#1a0000",
          }}
        />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/brutalist-tech/hero.tsx
git commit -m "feat(brutalist-tech): add hero with oversized overflowing name"
```

---

### Task 5: Services (Black Block)

**Files:**
- Create: `src/components/brutalist-tech/services.tsx`

- [ ] **Step 1: Create the services grid**

2x2 grid, intentionally misaligned. White borders 3px. Titles in Anton uppercase, potentially overflowing. Hover: instant red bg, white text.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const OFFSETS = [0, 20, -10, 30];

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="bg-black text-white py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] mb-8 sm:mb-16 overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.key}
              className="border-[3px] border-white p-5 sm:p-8 cursor-none overflow-hidden group hover:bg-[#ff0000] hover:border-[#ff0000]"
              style={{
                transition: "none",
                marginTop: i < 2 ? 0 : undefined,
                transform: `translateY(${OFFSETS[i]}px)`,
                minHeight: i === 0 ? "220px" : i === 3 ? "240px" : "200px",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3
                className="text-2xl sm:text-3xl md:text-4xl uppercase tracking-[0.15em] mb-3 overflow-hidden whitespace-nowrap"
                style={{ fontFamily: "var(--font-anton), sans-serif" }}
              >
                {t(`${service.key}.title`)}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-white/70 group-hover:text-white/90" style={{ transition: "none" }}>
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
git add src/components/brutalist-tech/services.tsx
git commit -m "feat(brutalist-tech): add misaligned services grid"
```

---

### Task 6: Tech Stack (White Block — Dual Marquee)

**Files:**
- Create: `src/components/brutalist-tech/tech-stack.tsx`

- [ ] **Step 1: Create the marquee tech stack**

Two horizontal rows scrolling in opposite directions. Giant Anton uppercase. Every 3rd tech in red. Borders top and bottom. No interactivity.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { TECH_NODES } from "@/lib/constants";

// Split tech nodes into two rows
const ROW_1 = TECH_NODES.filter((_, i) => i % 2 === 0);
const ROW_2 = TECH_NODES.filter((_, i) => i % 2 === 1);

function MarqueeRow({ techs, direction }: { techs: typeof TECH_NODES; direction: "left" | "right" }) {
  const animClass = direction === "left" ? "bt-marquee-left" : "bt-marquee-right";

  // Double the content for seamless loop
  const items = [...techs, ...techs];

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className={`inline-flex ${animClass}`}>
        {items.map((node, i) => (
          <span
            key={`${node.name}-${i}`}
            className="inline-block px-4 sm:px-6 md:px-8 text-3xl sm:text-5xl md:text-7xl uppercase tracking-[0.1em]"
            style={{
              fontFamily: "var(--font-anton), sans-serif",
              color: i % 3 === 0 ? "#ff0000" : "#000000",
            }}
          >
            {node.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  const t = useTranslations("techStack");

  return (
    <section id="tech-stack" className="bg-white text-black py-16 sm:py-24">
      <div className="mb-8 sm:mb-12 px-4 sm:px-6 md:px-16 lg:px-24">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>
      </div>

      <div className="border-y-4 border-black py-6 sm:py-8 space-y-4 sm:space-y-6 overflow-hidden">
        <MarqueeRow techs={ROW_1} direction="left" />
        <MarqueeRow techs={ROW_2} direction="right" />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/brutalist-tech/tech-stack.tsx
git commit -m "feat(brutalist-tech): add dual marquee tech stack"
```

---

### Task 7: Portfolio (Black Block)

**Files:**
- Create: `src/components/brutalist-tech/portfolio.tsx`

- [ ] **Step 1: Create the portfolio**

Stacked vertically, nearly full width. Full bleed screenshots. Project name overlaid with mix-blend-mode: difference. Hover: 4px red border, instant.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="bg-black text-white py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] mb-8 sm:mb-16 overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>

        <div className="space-y-6 sm:space-y-8">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative cursor-none border-4 border-transparent hover:border-[#ff0000]"
              style={{ transition: "none" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Full bleed screenshot */}
              <div className="relative aspect-video w-full">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 90vw"
                />
              </div>

              {/* Name overlay with mix-blend-mode */}
              <div
                className="absolute inset-0 flex items-end p-4 sm:p-8"
                style={{ mixBlendMode: "difference" }}
              >
                <h3
                  className="text-4xl sm:text-6xl md:text-8xl uppercase tracking-[0.1em] text-white leading-none"
                  style={{ fontFamily: "var(--font-anton), sans-serif" }}
                >
                  {project.name}
                </h3>
              </div>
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
git add src/components/brutalist-tech/portfolio.tsx
git commit -m "feat(brutalist-tech): add full-bleed portfolio with mix-blend-mode"
```

---

### Task 8: Contact (White Block)

**Files:**
- Create: `src/components/brutalist-tech/contact.tsx`

- [ ] **Step 1: Create the contact section**

Three links stacked vertically, full width. Anton giant uppercase. Thick black bottom border. Hover: instant red bg, white text.

```tsx
"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const LINKS = [
  { label: "WHATSAPP", href: CONTACT.whatsapp },
  { label: "EMAIL", href: `mailto:${CONTACT.email}` },
  { label: "GITHUB", href: CONTACT.github },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="bg-white text-black py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] mb-8 sm:mb-16 overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>

        <div>
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 sm:py-6 border-b-[3px] border-black cursor-none hover:bg-[#ff0000] hover:text-white hover:border-[#ff0000]"
              style={{
                fontFamily: "var(--font-anton), sans-serif",
                transition: "none",
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.15em]">
                {link.label}
              </span>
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
git add src/components/brutalist-tech/contact.tsx
git commit -m "feat(brutalist-tech): add stacked contact links"
```

---

### Task 9: Page Composition

**Files:**
- Modify: `src/components/brutalist-tech/page.tsx` (replace placeholder)

- [ ] **Step 1: Rewrite the page to compose all sections**

```tsx
"use client";

import dynamic from "next/dynamic";
import "@/app/brutalist-tech.css";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";

const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function BrutalistTechPage() {
  return (
    <div className="min-h-screen bt-no-radius bt-instant">
      <CustomCursor />
      <Navbar />
      <main>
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
git commit -m "feat(brutalist-tech): compose full theme page"
```
