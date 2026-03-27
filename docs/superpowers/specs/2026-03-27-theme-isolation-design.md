# Theme Isolation — Fully Distinct Page Designs

## Overview

Refactor the theme system from "same components, different colors" to "completely different page designs per theme." Each theme renders its own full set of section components with unique layouts, animations, and visual identity. Only the 3D terminal console and data constants are shared.

## Architecture

### File Structure

```
src/
  context/
    theme-context.tsx              — theme + reboot state
  components/
    shared/
      terminal-3d.tsx              — 3D console (color-agnostic, receives props)
      theme-reboot-overlay.tsx     — reboot transition overlay
    cyber-noir/
      page.tsx                     — composes all cyber-noir sections
      navbar.tsx
      hero.tsx
      services.tsx
      tech-stack.tsx
      portfolio.tsx
      contact.tsx
      particles.tsx
      custom-cursor.tsx
      scroll-indicator.tsx
    glitch-terminal/
      page.tsx
      navbar.tsx
      hero.tsx
      services.tsx
      tech-stack.tsx
      portfolio.tsx
      contact.tsx
      matrix-rain.tsx
      custom-cursor.tsx
    brutalist-tech/
      page.tsx
      navbar.tsx
      hero.tsx
      services.tsx
      tech-stack.tsx
      portfolio.tsx
      contact.tsx
      custom-cursor.tsx
  app/
    [locale]/
      page.tsx                     — routes to active theme's page component
    globals.css                    — reset, fonts, shared utilities only
    cyber-noir.css                 — cyber-noir specific styles
    glitch-terminal.css            — glitch-terminal specific styles
    brutalist-tech.css             — brutalist-tech specific styles
```

### ThemeContext

Manages three pieces of state:
- `theme`: `"cyber-noir" | "glitch-terminal" | "brutalist-tech"`
- `isRebooting`: boolean — whether the reboot overlay is active
- `triggerReboot(targetTheme)`: starts the reboot sequence — sets `isRebooting`, and after delay sets the new theme

The reboot overlay lives in the **layout**, not inside any theme. It renders above everything during transitions.

Persists to `localStorage` as before.

### Main page.tsx

```tsx
// src/app/[locale]/page.tsx — client component
const { theme } = useTheme();
switch (theme) {
  case "cyber-noir": return <CyberNoirPage />;
  case "glitch-terminal": return <GlitchTerminalPage />;
  case "brutalist-tech": return <BrutalistTechPage />;
}
```

Each theme page dynamically imports its client-only components (cursor, particles/rain) with `ssr: false`.

### Shared Terminal 3D

The terminal becomes color-agnostic. It receives a config prop:

```tsx
interface TerminalThemeConfig {
  primary: string;        // command text color
  accent: string;         // point light accent
  screenColor: string;    // screen material color
  screenEmissive: string; // screen emissive color
}
```

Each theme's hero passes its own config. The switch-theme command, reboot sequence, keyboard/click handling, and blinking cursor all stay inside the terminal.

When the terminal triggers a theme switch, it calls `triggerReboot(targetTheme)` from context instead of managing the overlay itself.

### CSS Strategy

Each theme gets its own CSS file. Globals only contains:
- Tailwind import
- `@theme` block with font variables and shared animations
- `html`/`body` base reset
- Scrollbar-hide and touch-device utilities

Theme CSS files are imported conditionally by each theme's page component. This means no style collisions — brutalist styles never affect cyber-noir, etc.

---

## Cyber Noir (keep as-is)

The current design stays exactly as it is. Files move from `src/components/` to `src/components/cyber-noir/` with no code changes besides import paths.

- Dark gradient background with noise overlay
- Cyan (#00e5ff) primary, purple (#a855f7) accent
- Shimmer text, glow borders, floating particles
- Canvas constellation tech stack
- Terminal-window portfolio cards
- Dot + ring + trail cursor

---

## Glitch Terminal

Aesthetic: corrupted operating system. Everything looks like a terminal process.

### Colors
- Background: #000000
- Primary: #00ff41 (Matrix green)
- Accent: #ff00ff (magenta for glitch flashes)
- Text: green for body, white for emphasis

### Typography
- JetBrains Mono everywhere — headings and body
- Glitch/chromatic aberration CSS on headings

### Global Effects
- Scanlines overlay (repeating-linear-gradient, green tint)
- Matrix rain characters falling in background (replaces particles)
- Block cursor (green blinking rectangle)

### Navbar
Fixed line at top styled as a terminal prompt: `root@pablo:~$` followed by section links as commands (`cd /services`, `cd /stack`, etc.). Monospace green, no background fill. Bottom border 1px green with intermittent glitch flicker (CSS animation that briefly offsets the border).

### Hero
Full black screen. Name "PABLO MANFREDI" types in character by character (typewriter) in green with random glitch interruptions — characters briefly corrupt (swap to random chars) then fix themselves. Below the name, the role appears as terminal output: `> role: Full Stack Developer` (also typed). Terminal 3D beside it with CRT scanlines and green/magenta lights. No scroll indicator dot — instead `[scroll down]` in blinking monospace at bottom.

### Services
Presented as running processes, vertical layout:
```
[PID 001] fullstack    — RUNNING ██████████ 100%
  > Desarrollo web completo de principio a fin...

[PID 002] automation   — RUNNING ██████████ 100%
  > Automatización de procesos y pipelines...
```
Progress bars fill with a green block animation when the section scrolls into view. Chromatic aberration on the PID/name text. Each process card has no border — just a faint green horizontal rule between them.

### Tech Stack
Displayed as a terminal `ls -la` output — a monospace table:
```
drwxr-xr-x  pablo  staff  Next.js
drwxr-xr-x  pablo  staff  TypeScript
-rw-r--r--  pablo  staff  PostgreSQL
```
Columns: permissions, owner, group, name. All green text on black. On hover over a row, the row highlights and shows `cat dependencies.json` output below with related technologies. Scanline background. Scrollable if needed.

### Portfolio
Terminal windows in a tiling window manager style — overlapping slightly, stacked with slight offsets. Each window has a title bar with `[x] [_] [□]` controls (decorative) and the project name. Screenshot inside with a green CRT filter overlay (CSS filter: hue-rotate + brightness + contrast to tint green). Hover causes the window to "flicker" (opacity jitters via CSS animation). Click opens the URL.

### Contact
Rendered as terminal JSON output:
```
$ cat contact.json
{
  "whatsapp": "+54...",
  "email": "pablo@...",
  "github": "mfpablo"
}
```
Each value is a clickable link. On hover, the value text glows brighter green. The `$` prompt and braces are static text, non-interactive.

---

## Brutalist Tech

Aesthetic: anti-design as design. Intentionally broken rules, extreme contrast, visual provocation.

### Colors
- Alternating section backgrounds: white (#ffffff) and black (#000000)
- Text: inverts per section (black on white, white on black)
- Accent: red (#ff0000) — single electric color, used for hover states and emphasis
- No gradients anywhere — flat, hard colors

### Typography
- Anton (Google Font) for all headings — ultra-bold, uppercase, extreme letter-spacing (0.15em+)
- JetBrains Mono for body/detail text
- Headings intentionally oversized — designed to overflow and get cut off

### Global Effects
- No particles, no noise, no glow, no shimmer
- No border-radius on anything — all square corners
- No smooth transitions — all hover/state changes are instant (transition: none)
- Thick borders (3-4px) instead of thin glowing ones
- The stark contrast between black and white sections IS the visual effect

### Navbar
Opaque sticky bar with 3px border (color inverts with scroll position over sections). Links in Anton uppercase separated by `|` pipes. Hover: text background instantly becomes red, text turns white. Language toggle is a solid red square. No blur, no transparency — raw and opaque.

### Hero (white block)
Name "PABLO MANFREDI" in Anton at an absurdly large size — deliberately overflows the right edge of the viewport, clipped by overflow-x hidden. Black on white. Role text in small monospace, positioned asymmetrically flush against the left edge with minimal margin. Terminal 3D below (full width, contained height), framed with a 4px black border. No particles, no glow.

### Services (black block)
2x2 grid but intentionally misaligned — one card taller, another offset 20px down. White borders 3px. Titles in Anton uppercase large enough to potentially overflow the card (overflow hidden clips them). Description in small monospace. Hover: entire card instantly turns red background, white text. No transition duration.

### Tech Stack (white block)
Two horizontal marquee rows of technology names in giant Anton uppercase, scrolling in opposite directions (CSS animation, infinite loop). Black text, every 3rd technology in red. Top and bottom borders 4px black. No interactivity — purely a visual statement. The marquee never stops.

### Portfolio (black block)
Projects stacked vertically, each nearly full width. Screenshot at full bleed — no padding, no card chrome, no window decoration. Project name overlaid on the screenshot in giant white Anton text using CSS `mix-blend-mode: difference` (inverts against the image). Hover: a red border appears (4px, instant).

### Contact (white block)
Three links stacked vertically, each on its own line spanning full width. Anton giant uppercase text, black. Each link has a thick black bottom border. Hover: entire row background turns red instantly, text turns white. Minimal, impactful.

### Cursor
Thick crosshair (two 2px lines forming +). Color inverts based on the section background — black cross on white sections, white cross on black sections. Achieved by reading the cursor's Y position and checking which section it overlaps. No trail, no glow.

---

## Shared Data

All themes use the same:
- `src/lib/constants.ts` (PROJECTS, TECH_NODES, TECH_CONNECTIONS, SERVICES, CONTACT, TERMINAL_COMMANDS)
- `messages/es.json` and `messages/en.json` (translations)
- Terminal 3D component and reboot overlay (from `shared/`)

---

## Migration Steps (high level)

1. Refactor ThemeContext to manage reboot state centrally
2. Move reboot overlay to layout level
3. Create `shared/` directory, move terminal-3d and reboot overlay there, make terminal color-agnostic
4. Create `cyber-noir/` directory, move all current components there as-is, fix imports
5. Split globals.css into globals.css + cyber-noir.css
6. Update main page.tsx to switch between theme pages
7. Build glitch-terminal theme (all sections from scratch)
8. Build brutalist-tech theme (all sections from scratch)
