# Retro City Pop — Fully Distinct Page Design

## Overview

A 4th theme for the portfolio: 80s Japanese City Pop / Miami Vice aesthetic. Sunset gradients, chrome typography, retro perspective grid, katakana decorative elements, neon glow effects, and vinyl/cassette-inspired UI elements.

## Architecture

Same as the other themes — a complete independent page at `src/components/retro-citypop/page.tsx` with its own sections, cursor, and background effects. Only the 3D terminal and data constants are shared.

### File Structure

```
src/components/retro-citypop/
  page.tsx              — composes all sections + global effects
  navbar.tsx            — semi-transparent blur bar with script font
  hero.tsx              — retro sun + chrome name + terminal 3D
  services.tsx          — vinyl/cassette-style floating cards
  tech-stack.tsx        — audio equalizer bars visualization
  portfolio.tsx         — vinyl record collection grid
  contact.tsx           — neon sign links
  perspective-grid.tsx  — infinite perspective grid background
  retro-sun.tsx         — semicircle sun with horizontal stripes
  custom-cursor.tsx     — pink glow circle with gradient trail
src/app/
  retro-citypop.css     — theme-specific styles
```

### Theme Registration

Add `"retro-citypop"` to the `Theme` type in `src/context/theme-context.tsx` and to `THEME_ORDER`. Add a case in `src/app/[locale]/page.tsx` to route to `<RetroCitypopPage />`.

---

## Colors

- Background: linear-gradient #1a0a2e → #0d0533 (deep blue-violet night)
- Primary: #FF6B9D (sunset pink)
- Secondary: #FF9A5C (warm orange)
- Accent: #C77DFF (violet)
- Highlight: #7DF9FF (cyan)
- Text: #FFF0F5 (lavender blush — pinkish white)
- Text muted: rgba(255, 240, 245, 0.5)

---

## Typography

- **Pacifico** (Google Font, already available or add to layout) for all headings and the hero name — cursive script, city pop vinyl cover aesthetic
- **JetBrains Mono** for body/detail text
- Chrome text effect on headings: `background: linear-gradient(180deg, #fff 0%, #FF6B9D 40%, #FF9A5C 60%, #fff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;`

---

## Global Effects

### Perspective Grid Background
Fixed background covering full viewport. CSS-only grid of lines converging to a vanishing point on the horizon (center, ~40% from top). Lines in pink/violet at low opacity (0.1-0.15). Animates slowly scrolling toward the viewer (translateZ or background-position shift). Renders behind everything at z-index 0.

### Katakana Particles
Floating katakana characters as decorative particles (like cyber-noir's particles but with Japanese characters). Characters: シティ, ポップ, 東京, ネオン, 夜, 夢, 音楽, 光. Slow float upward, low opacity (0.15-0.3), pink/violet/cyan colors, various sizes. ~20 particles.

### Cursor
Circle (8px) with pink glow (box-shadow), plus a fading gradient trail (pink→violet→transparent). Uses canvas for the trail, motion values for the dot — same pattern as cyber-noir cursor but with pink colors.

---

## Navbar

Semi-transparent bar with backdrop-blur. Text in Pacifico for the name/logo on the left (small script signature). Section links in monospace, underline glow pink on hover. Language toggle as text with pink glow. Background: `rgba(26, 10, 46, 0.7)` with `backdrop-blur-md`. Bottom border: 1px pink at 20% opacity.

---

## Hero

- **Retro sun:** Large semicircle centered, positioned behind content. Gradient: #FF9A5C (top) → #FF6B9D (middle) → #C77DFF (bottom). Horizontal stripe cutouts (5-6 stripes, increasing gap toward bottom, achieved with repeating-linear-gradient mask or individual divs). Width ~60vw, positioned at bottom of hero section, only top half visible.

- **Name:** "PABLO MANFREDI" in Pacifico, large (text-5xl to text-7xl responsive), with chrome gradient effect (linear-gradient white→pink→orange→white, background-clip text). Centered above the sun.

- **Role:** Below name, monospace text with cyan glow: `シティポップ · Full Stack Developer`. Subtle text-shadow in cyan.

- **Terminal 3D:** Right side on desktop, below text on mobile. Colors: primary #FF6B9D, accent #C77DFF, screenColor #1a0a2e, screenEmissive #2a0a3e.

- **Scroll indicator:** `▼` character with pulsing pink glow, centered at bottom.

---

## Services

2x2 grid of floating cards with vinyl/cassette aesthetic.

Each card:
- Background: subtle violet-dark gradient (`rgba(30, 15, 60, 0.6)`) with backdrop-blur
- Border: 1px solid pink at 20% opacity
- Icon circle at top with orange glow (#FF9A5C)
- Title in Pacifico with subtle chrome gradient
- Description in monospace, muted pinkish-white
- Hover: card elevates (translateY -8px), border glows brighter (pink+cyan shadow), bloom shadow increases
- Float/bounce animation (CSS, staggered per card)

Uses SVG icons from the SERVICES constant (same as cyber-noir: code, test, api, infra).

---

## Tech Stack

Audio equalizer visualization — vertical bars representing technologies.

- Each tech node becomes a vertical bar
- Bar height varies pseudo-randomly based on node name hash (40-100% of max height)
- Colors: gradient per bar from pink (bottom) → orange (middle) → violet (top)
- Bars pulse with a subtle CSS animation (transform scaleY oscillating ±10%, staggered timing per bar)
- CRT scanlines overlay on the bars container (repeating-linear-gradient, very subtle)
- Tech name below each bar in monospace, small text, rotated -45deg on desktop, horizontal on mobile
- Grouped by category with Pacifico category label
- Hover: bar turns cyan, name appears larger above the bar
- Container has top/bottom border 1px pink

---

## Portfolio

Vinyl record collection — projects displayed as album covers.

Each project:
- Square crop container (aspect-ratio 1:1) with the project screenshot
- Pink→violet gradient border (2px)
- Project name overlaid at bottom in Pacifico with pink text-shadow glow
- Hover effect: the cover rotates slightly (rotate 2deg), and a black vinyl disc circle slides out from the right edge (~20% visible, CSS transform translateX). The disc has concentric circle grooves (CSS radial-gradient).
- Grid: 3 columns desktop, 2 tablet, 1 mobile
- Staggered entrance animation (Framer Motion whileInView)

---

## Contact

Neon sign aesthetic — glowing text on dark background.

- Section heading "Contacto" in Pacifico with intense neon glow (multi-layer text-shadow: 0 0 10px, 0 0 20px, 0 0 40px in pink)
- Three links stacked vertically, centered
- Each link styled as a neon tube sign:
  - WhatsApp: pink neon (#FF6B9D)
  - Email: cyan neon (#7DF9FF)
  - GitHub: violet neon (#C77DFF)
- Text-shadow multi-layer to simulate neon tube glow
- Hover: subtle flicker animation (opacity jitter 2-3 frames), then intensified glow
- Monospace text, generous vertical spacing

---

## Shared Data

Uses the same constants as all other themes:
- `PROJECTS`, `TECH_NODES`, `SERVICES`, `CONTACT`, `TERMINAL_COMMANDS` from `src/lib/constants.ts`
- Translations from `messages/es.json` and `messages/en.json`
- Terminal 3D from `src/components/shared/terminal-3d.tsx`

---

## Integration Steps

1. Add Pacifico font to layout.tsx (if not already present)
2. Add `"retro-citypop"` to Theme type and THEME_ORDER in theme-context.tsx
3. Add routing case in page.tsx
4. Create all components in `src/components/retro-citypop/`
5. Create `src/app/retro-citypop.css`
6. Verify build
