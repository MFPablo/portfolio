# Citypop Illustrated Flat — Driving Scene Redesign

## Overview

Radical aesthetic overhaul of the retro-citypop theme. The entire page becomes a continuous driving scene: a vintage convertible cruises along a coastal city avenue at sunset. The user scrolls to "drive" through the scene. Inspired by classic Japanese city pop album art — illustrated flat style with dramatic violet-magenta sunset sky, silhouetted palm trees, illuminated building skylines, and a green mint convertible.

## Reference

Image: Classic city pop illustration — violet-to-magenta gradient sky, dark building silhouettes with golden lit windows, silhouetted palm trees, terracotta road, green mint vintage convertible.

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Sky top | Deep violet | `#4A2080` |
| Sky mid | Magenta | `#8B3A8F` |
| Sky lower | Rose | `#C45C7C` |
| Sky horizon | Coral | `#D4836B` |
| Buildings | Very dark purple | `#1A1028` / `#2D1B3D` |
| Windows (lit) | Gold | `#E8C55A` / `#F0D97A` |
| Road | Dark terracotta | `#8B3A3A` |
| Road line | Faded yellow | `#D4A03A` |
| Car body | Mint green | `#6BBF8A` |
| Car highlights | Lighter mint | `#8ED9A8` |
| Palm trees | Near black | `#0D0815` |
| Water | Blue | `#3A7BC8` |
| Neon signs | Pink `#FF6B9D`, Cyan `#7DF9FF`, Violet `#C77DFF` |
| Text primary | Lavender white | `#FFF0F5` |
| Text muted | | `rgba(255, 240, 245, 0.5)` |

## Architecture

Same isolated page pattern. All components in `src/components/retro-citypop/`. The key new concept: a **scroll-driven scene** where the page reads as a horizontal journey but the user scrolls vertically.

### New/Modified Components

```
src/components/retro-citypop/
  page.tsx              — scene container with scroll tracking + sky background
  scroll-car.tsx        — NEW: fixed-position vintage convertible, moves with scroll
  palm-tree.tsx         — NEW: reusable palm tree silhouette (SVG)
  city-building.tsx     — REWRITE: buildings as flat illustrated skyline pieces
  hero.tsx              — sun + palm trees + name as road sign
  services.tsx          — neon sign boards along the avenue
  tech-stack.tsx        — skyline of buildings (each tech = building)
  portfolio.tsx         — cinema marquees / building facades with project screens
  contact.tsx           — final destination, car parks, big neon sign
  navbar.tsx            — updated colors for dark theme
  retro-sun.tsx         — updated gradient to match new palette
  perspective-grid.tsx  — REMOVE or replace with road perspective
  katakana-particles.tsx — keep but update colors
  custom-cursor.tsx     — update colors to match new palette
src/app/
  retro-citypop.css     — updated styles for new palette + new animations
```

## The Driving Scene

### Scroll-Driven Car (`scroll-car.tsx`)
- `position: fixed` at bottom of viewport, ~80px from bottom
- Horizontal position maps to scroll progress: `left: scrollProgress * (viewportWidth - carWidth)`
- At 0% scroll → car is at ~20% from left. At 100% → car is at ~80% from right
- CSS/SVG flat illustration of vintage convertible (side profile)
- Subtle bounce animation on the suspension (CSS, continuous)
- Wheels rotate proportionally to scroll delta (CSS transform rotate)
- The car is ~120px wide on desktop, ~80px on mobile
- z-index above road, below UI elements

### Scene Layers (parallax via scroll)
- **Layer 0 — Sky:** Fixed background gradient, doesn't move. The gradient itself fills the entire page background.
- **Layer 1 — Distant skyline:** Very slow parallax (0.1x scroll speed). Tiny buildings on the horizon line, faint.
- **Layer 2 — Main content:** Buildings, palm trees, signs — normal scroll (1x).
- **Layer 3 — Road:** Always visible at bottom ~120px of viewport. Fixed position. Has dashed center line that animates with scroll.
- **Layer 4 — Car:** Fixed position on the road, moves horizontally.

### Road Element
- Fixed at bottom of viewport, height ~100-120px
- Background: `#8B3A3A` with subtle darker edge at bottom
- Dashed center line (yellow `#D4A03A`) that scrolls horizontally with page progress
- Subtle sidewalk/curb line at top edge

## Sections

### Hero
- Large retro sun (updated gradient: coral → rose → magenta → violet)
- 3-4 palm tree silhouettes in foreground, varying heights
- Name "PABLO MANFREDI" as large text with chrome effect (updated to new palette: white → pink → coral → white)
- Role text in cyan glow
- Terminal 3D on right side (updated colors for dark theme)
- Background is the sky gradient — no separate bg needed

### Services — Neon Sign Avenue
- Each service displayed as a roadside neon sign board
- Sign boards have a dark frame/post with glowing neon text
- Signs appear staggered left/right of the "road" as you scroll
- Each sign has a different neon color (pink, cyan, violet, gold)
- 1-2 palm trees between signs
- Framer Motion whileInView for sign "turning on" effect (flicker then glow)

### Tech Stack — The Skyline
- Continuous skyline of buildings, each representing a technology
- Building height based on "importance": Next.js, TypeScript, React = tallest (rascacielos). Others scaled down.
- Buildings are flat illustrated rectangles with:
  - Dark base color (`#1A1028` to `#2D1B3D`, varied)
  - Lit windows in gold (`#E8C55A`) at random positions, some dark
  - Neon sign on rooftop or facade with the tech name
  - Subtle roof details (antenna, water tower, AC units as tiny rectangles)
- Section heading in chrome text
- Palm trees scattered between some buildings
- A distant mountain/hill silhouette behind the skyline (like in reference image)
- Water reflection strip between distant skyline and main skyline

### Portfolio — Cinema District
- Projects displayed as building facades with illuminated marquees
- Each project has:
  - A building-like frame with the project screenshot as a "screen" or "window display"
  - Project name on a marquee/awning above
  - Neon border glow on hover
- Grid layout: 3 cols desktop, 2 tablet, 1 mobile

### Contact — Destination
- "You've arrived" feeling
- Large neon sign with contact heading (intense multi-layer glow)
- Contact links as individual neon signs (WhatsApp pink, Email cyan, GitHub violet)
- Car "stops" here (scroll position ~100%)
- Maybe a "parking" or "garage" visual cue

## Navbar
- Semi-transparent dark background: `rgba(26, 16, 40, 0.85)`
- Backdrop blur
- Text in lavender white, hover in pink neon
- Border bottom: subtle pink at low opacity

## Global Effects
- **Katakana particles:** Keep, update colors to match new neon palette (pink, cyan, violet, gold)
- **Custom cursor:** Update to pink/magenta glow trail on dark background
- **Perspective grid:** Remove. Replaced by the road element.
- **Road animation:** The dashed center line scrolls with a CSS animation tied to scroll progress

## Typography
- **Righteous** (already loaded) for headings — kept
- **JetBrains Mono** for body text — kept
- Chrome text effect updated to new palette gradient

## Implementation Priority
The buildings in tech-stack are the most important visual element. The car scroll interaction is the most important UX element. These two + the color palette change form the core of the redesign.

## Tech Constraints
- All illustrations in CSS/SVG inline — no external image assets
- Scroll tracking via `useEffect` + `requestAnimationFrame` for performance
- No canvas (except existing cursor trail) — DOM elements for accessibility
- Framer Motion for section entrance animations
- CSS transforms for parallax layers
