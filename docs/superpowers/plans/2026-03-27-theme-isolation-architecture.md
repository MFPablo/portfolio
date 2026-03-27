# Theme Isolation Architecture — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure the theme system so each theme renders a completely independent page with its own components, sharing only the 3D terminal and data constants.

**Architecture:** Move current components into `src/components/cyber-noir/`, create `src/components/shared/` for terminal and overlay, refactor ThemeContext to manage reboot centrally, make the main page route to the active theme's page component. After this plan, cyber-noir works exactly as before, and placeholder pages exist for glitch-terminal and brutalist-tech.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS v4, Framer Motion, React Three Fiber

**Spec:** `docs/superpowers/specs/2026-03-27-theme-isolation-design.md`

---

### Task 1: Refactor ThemeContext to manage reboot state centrally

**Files:**
- Modify: `src/context/theme-context.tsx`

The context needs to own the reboot state so the overlay can live in the layout (above all theme pages) instead of inside each terminal.

- [ ] **Step 1: Rewrite theme-context.tsx**

```tsx
"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

export type Theme = "cyber-noir" | "glitch-terminal" | "brutalist-tech";

const THEME_ORDER: Theme[] = ["cyber-noir", "glitch-terminal", "brutalist-tech"];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isRebooting: boolean;
  triggerReboot: (targetTheme: Theme) => void;
  onRebootComplete: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("cyber-noir");
  const [mounted, setMounted] = useState(false);
  const [isRebooting, setIsRebooting] = useState(false);
  const [pendingTheme, setPendingTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("portfolio-theme") as Theme | null;
    if (stored && THEME_ORDER.includes(stored)) {
      setThemeState(stored);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("portfolio-theme", theme);
    }
  }, [theme, mounted]);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
  }, []);

  const triggerReboot = useCallback((targetTheme: Theme) => {
    setPendingTheme(targetTheme);
    // Small delay so the terminal can show its sequence before the overlay
    setTimeout(() => {
      setIsRebooting(true);
      setThemeState(targetTheme);
    }, 1200);
  }, []);

  const onRebootComplete = useCallback(() => {
    setIsRebooting(false);
    setPendingTheme(null);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isRebooting, triggerReboot, onRebootComplete }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export { THEME_ORDER };
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit 2>&1 | head -20`

There will be errors because other files still use the old API — that's expected. Just confirm the context file itself has no syntax errors by checking the output doesn't reference `theme-context.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/context/theme-context.tsx
git commit -m "refactor: add reboot state management to ThemeContext"
```

---

### Task 2: Create shared directory and move terminal + overlay

**Files:**
- Create: `src/components/shared/terminal-3d.tsx`
- Create: `src/components/shared/theme-reboot-overlay.tsx`

Move the terminal and overlay into `shared/`. Make the terminal color-agnostic by receiving a config prop instead of reading THEME_COLORS internally. Remove the internal ThemeRebootOverlay rendering from the terminal — it will live in the layout.

- [ ] **Step 1: Create shared directory**

```bash
mkdir -p src/components/shared
```

- [ ] **Step 2: Create shared/theme-reboot-overlay.tsx**

This overlay no longer reads `useTheme` for flash color — it receives it from the context's theme state (which already switched by the time the overlay shows). Keep it simple: always use the NEW theme's color.

```tsx
"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/theme-context";

const FLASH_COLORS: Record<string, string> = {
  "cyber-noir": "#00e5ff",
  "glitch-terminal": "#00ff41",
  "brutalist-tech": "#ff0000",
};

export function ThemeRebootOverlay() {
  const { theme, isRebooting, onRebootComplete } = useTheme();
  const flashColor = FLASH_COLORS[theme] ?? "#00e5ff";

  useEffect(() => {
    if (isRebooting) {
      const timer = setTimeout(onRebootComplete, 1500);
      return () => clearTimeout(timer);
    }
  }, [isRebooting, onRebootComplete]);

  return (
    <AnimatePresence>
      {isRebooting && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-black" />
          <div className="absolute inset-0 reboot-static" style={{ opacity: 0.15 }} />
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: flashColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0, 0.15, 0] }}
            transition={{ duration: 1.2, times: [0, 0.2, 0.4, 0.6, 1] }}
          />
          <motion.div
            className="absolute left-0 right-0 h-[2px]"
            style={{ backgroundColor: flashColor, boxShadow: `0 0 10px ${flashColor}` }}
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            transition={{ duration: 0.8, repeat: 1, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 3: Create shared/terminal-3d.tsx**

Copy the current `terminal-3d.tsx` and refactor it to:
1. Accept a `colors` prop of type `TerminalThemeConfig` instead of reading from internal THEME_COLORS
2. Use `triggerReboot` from context instead of managing `isRebooting` + `ThemeRebootOverlay` internally
3. Remove the `ThemeRebootOverlay` rendering from its JSX — it now lives in layout
4. Export `TerminalThemeConfig` type

The interface:

```tsx
export interface TerminalThemeConfig {
  primary: string;
  accent: string;
  screenColor: string;
  screenEmissive: string;
}
```

Key changes inside `Terminal3D`:
- Props: `{ colors: TerminalThemeConfig }` instead of reading `useTheme` for colors
- Still uses `useTheme()` but only for `theme` (to know current theme name for the cycle), `triggerReboot` (to start the reboot), and nothing else
- Remove `isRebooting` state, `setTheme` usage, `handleRebootComplete`, and the `<ThemeRebootOverlay>` from JSX
- In `executeSwitch`: call `triggerReboot(targetTheme)` instead of manually setting `isRebooting` and `setTheme`
- After calling `triggerReboot`, set phase back to "boot" via a timeout (so it replays the boot animation on the new theme)
- Replace all `THEME_COLORS[theme]` lookups with `colors` prop
- The `primary` and `accent` for lights come from `colors` prop

Here's the executeSwitch rewrite:

```tsx
const executeSwitch = useCallback(() => {
  if (phase !== "ready") return;
  setPhase("reboot");

  const currentIndex = THEME_ORDER.indexOf(theme);
  const targetTheme = THEME_ORDER[(currentIndex + 1) % THEME_ORDER.length];

  const sequence = [
    { text: "$ switch-theme", delay: 0 },
    { text: "> shutting down...", delay: 300 },
    { text: "> clearing framebuffer...", delay: 600 },
    { text: `> loading theme: ${targetTheme}`, delay: 900 },
    { text: "> rebooting...", delay: 1100 },
  ];

  setLines(["$ switch-theme"]);
  const timers: ReturnType<typeof setTimeout>[] = [];

  for (const step of sequence.slice(1)) {
    const t = setTimeout(() => {
      setLines((prev) => [...prev, step.text]);
    }, step.delay);
    timers.push(t);
  }

  // Trigger reboot via context — context handles the delay before switching
  triggerReboot(targetTheme);

  // Reset to boot phase after reboot completes
  const resetTimer = setTimeout(() => {
    setPhase("boot");
    setLines([]);
  }, 2700);
  timers.push(resetTimer);

  rebootTimersRef.current = timers;
}, [phase, theme, triggerReboot]);
```

Remove the `handleRebootComplete` callback entirely.

Remove the `<ThemeRebootOverlay>` from the return JSX.

- [ ] **Step 4: Verify shared files compile**

Run: `npx tsc --noEmit 2>&1 | head -30`

Expect errors from files still importing old paths — that's OK at this stage.

- [ ] **Step 5: Commit**

```bash
git add src/components/shared/
git commit -m "feat: create shared terminal and overlay components"
```

---

### Task 3: Move Cyber Noir components to their own directory

**Files:**
- Create: `src/components/cyber-noir/` directory
- Move: all current components (navbar, hero, services, tech-stack, portfolio, contact, particles, custom-cursor, scroll-indicator) into `src/components/cyber-noir/`
- Create: `src/components/cyber-noir/page.tsx` — composes all sections
- Delete: `src/components/dynamic-client-components.tsx` (replaced by cyber-noir/page.tsx internal dynamic imports)

- [ ] **Step 1: Create directory and move files**

```bash
mkdir -p src/components/cyber-noir
mv src/components/navbar.tsx src/components/cyber-noir/
mv src/components/hero.tsx src/components/cyber-noir/
mv src/components/services.tsx src/components/cyber-noir/
mv src/components/tech-stack.tsx src/components/cyber-noir/
mv src/components/portfolio.tsx src/components/cyber-noir/
mv src/components/contact.tsx src/components/cyber-noir/
mv src/components/particles.tsx src/components/cyber-noir/
mv src/components/custom-cursor.tsx src/components/cyber-noir/
mv src/components/scroll-indicator.tsx src/components/cyber-noir/
rm src/components/dynamic-client-components.tsx
rm src/components/terminal-3d.tsx
rm src/components/theme-reboot-overlay.tsx
```

- [ ] **Step 2: Fix imports in all moved files**

Update all imports in the moved files. The main changes:
- `@/context/theme-context` stays the same (absolute path)
- `@/lib/constants` stays the same
- `@/hooks/*` stays the same
- Internal cross-references like `./scroll-indicator` stay the same (they're in the same directory)
- `hero.tsx` imports terminal-3d: change to `@/components/shared/terminal-3d`

In `src/components/cyber-noir/hero.tsx`, update the dynamic import:

```tsx
const Terminal3D = dynamic(() => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D), {
```

And in the `Terminal3D` usage, pass the colors prop:

```tsx
<Terminal3D colors={{
  primary: "#00e5ff",
  accent: "#a855f7",
  screenColor: "#0a0a1a",
  screenEmissive: "#001a22",
}} />
```

Remove `useTheme` import from hero.tsx if it was only used for the theme check on glitch-text. In cyber-noir, the name always uses shimmer-text, never glitch-text. So remove the theme conditional:

```tsx
<h1 className="font-[family-name:var(--font-syne)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black shimmer-text leading-tight tracking-tighter">
```

Remove `useTheme` from all cyber-noir components — they don't need it since they're only rendered when the theme IS cyber-noir. Remove all theme-conditional code (ternaries based on theme). Use hardcoded cyber-noir values directly.

For example, in `navbar.tsx`: replace `var(--theme-text-muted)` with hardcoded `rgba(240, 240, 240, 0.6)`, and `var(--theme-primary)` with `#00e5ff`. Or better: keep using CSS variables but remove the `useTheme` hook since the CSS variables are set by the theme context on `<html>`.

**Recommended approach**: Keep CSS variables (`var(--theme-primary)` etc.) in the cyber-noir components. They still work because the `<html>` element has `data-theme="cyber-noir"` set by the context. This means zero code changes in the component logic — just fix import paths. Only `hero.tsx` needs changes for the terminal import and colors prop.

- [ ] **Step 3: Create cyber-noir/page.tsx**

```tsx
"use client";

import dynamic from "next/dynamic";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";

const Particles = dynamic(() => import("./particles").then((m) => m.Particles), { ssr: false });
const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function CyberNoirPage() {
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

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "refactor: move cyber-noir components to dedicated directory"
```

---

### Task 4: Create placeholder pages for Glitch Terminal and Brutalist Tech

**Files:**
- Create: `src/components/glitch-terminal/page.tsx`
- Create: `src/components/brutalist-tech/page.tsx`

These are minimal placeholder pages that show the terminal and a message. They'll be fully built in Plans 2 and 3.

- [ ] **Step 1: Create glitch-terminal/page.tsx**

```bash
mkdir -p src/components/glitch-terminal
```

```tsx
"use client";

import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  { ssr: false }
);

export function GlitchTerminalPage() {
  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono flex flex-col items-center justify-center gap-8 px-4">
      <h1 className="text-2xl">root@pablo:~$ echo &quot;coming soon&quot;</h1>
      <div className="w-full max-w-3xl h-[400px]">
        <Terminal3D colors={{
          primary: "#00ff41",
          accent: "#ff00ff",
          screenColor: "#0a0a0a",
          screenEmissive: "#001a00",
        }} />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create brutalist-tech/page.tsx**

```bash
mkdir -p src/components/brutalist-tech
```

```tsx
"use client";

import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  { ssr: false }
);

export function BrutalistTechPage() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center gap-8 px-4"
      style={{ fontFamily: "var(--font-anton), sans-serif" }}
    >
      <h1 className="text-6xl uppercase tracking-[0.2em]">COMING SOON</h1>
      <div className="w-full max-w-3xl h-[400px] border-4 border-black">
        <Terminal3D colors={{
          primary: "#ff0000",
          accent: "#0000ff",
          screenColor: "#1a1a1a",
          screenEmissive: "#1a0000",
        }} />
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/glitch-terminal/ src/components/brutalist-tech/
git commit -m "feat: add placeholder pages for glitch-terminal and brutalist-tech"
```

---

### Task 5: Update main page, layout, and CSS

**Files:**
- Modify: `src/app/[locale]/page.tsx` — route to theme pages
- Modify: `src/app/[locale]/layout.tsx` — render reboot overlay at layout level
- Modify: `src/app/globals.css` — strip to shared-only styles

- [ ] **Step 1: Rewrite main page.tsx**

The page must be a client component to read the theme context.

```tsx
"use client";

import { useTheme } from "@/context/theme-context";
import { CyberNoirPage } from "@/components/cyber-noir/page";
import { GlitchTerminalPage } from "@/components/glitch-terminal/page";
import { BrutalistTechPage } from "@/components/brutalist-tech/page";

export default function Home() {
  const { theme } = useTheme();

  switch (theme) {
    case "glitch-terminal":
      return <GlitchTerminalPage />;
    case "brutalist-tech":
      return <BrutalistTechPage />;
    case "cyber-noir":
    default:
      return <CyberNoirPage />;
  }
}
```

- [ ] **Step 2: Add reboot overlay to layout.tsx**

The layout needs a client wrapper component to render the overlay since the layout itself is a server component. Create a small wrapper:

Add to `src/app/[locale]/layout.tsx`, after the ThemeProvider:

```tsx
import { ThemeRebootOverlay } from "@/components/shared/theme-reboot-overlay";
```

And wrap children:

```tsx
<ThemeProvider>
  {children}
  <ThemeRebootOverlay />
</ThemeProvider>
```

Since `ThemeRebootOverlay` is a client component and it's rendered inside `ThemeProvider` (also client), this works fine.

- [ ] **Step 3: Strip globals.css to shared-only styles**

Remove all theme-specific CSS variable blocks (`html[data-theme="glitch-terminal"]`, `html[data-theme="brutalist-tech"]`), all theme-specific overrides (scanlines, glitch-text, brutalist overrides). Keep only:

- `@import "tailwindcss"` and `@theme` block
- `html`, `body` base styles (but using cyber-noir defaults since it's the default theme)
- `.scrollbar-hide`, touch cursor disable
- `.reboot-static` keyframes (needed by shared overlay)
- The cyber-noir CSS variables as default on `html` (these are the fallback)

The theme-specific classes (`.glow-border`, `.shimmer-text`, `.glow-text`, `.scanlines`, `.glitch-text`, brutalist overrides) should each move to their respective theme's CSS or be inlined in components. For this task, keep `.glow-border`, `.shimmer-text`, `.glow-text` in globals since cyber-noir uses them and they're the default. Glitch-terminal and brutalist-tech will NOT use these classes — they'll have their own styles.

Remove:
- `html[data-theme="glitch-terminal"] { ... }` block
- `html[data-theme="brutalist-tech"] { ... }` block
- `@keyframes glitch-text` and `.glitch-text`
- `.scanlines`
- All `[data-theme="brutalist-tech"]` override blocks

Keep the `html, html[data-theme="cyber-noir"]` block as just `html` (it's the default).

- [ ] **Step 4: Verify everything compiles**

Run: `npx tsc --noEmit`

Fix any import path issues.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "refactor: wire theme routing, layout overlay, and clean up globals.css"
```

---

### Task 6: Verify the full app works

- [ ] **Step 1: Run the dev server and verify**

```bash
npm run dev
```

Check:
1. Cyber Noir loads as default — all sections render correctly
2. Click the terminal switch-theme command — reboot overlay plays, switches to glitch-terminal placeholder
3. Click again — switches to brutalist-tech placeholder
4. Click again — back to cyber-noir
5. Refresh the page — theme persists from localStorage

- [ ] **Step 2: Fix any remaining issues found during verification**

- [ ] **Step 3: Final commit if any fixes were needed**

```bash
git add -A
git commit -m "fix: resolve issues found during theme isolation verification"
```
