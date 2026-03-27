# Theme Switcher + Glitch Terminal Theme

## Overview

Add a theme system with two themes (Cyber Noir and Glitch Terminal) switchable via a command in the 3D terminal. Theme change triggers a "reboot" transition animation.

## Theme System Architecture

### React Context
- `src/context/theme-context.tsx` — provides `theme` ("cyber-noir" | "glitch-terminal") and `setTheme`
- Persists to `localStorage`
- Wraps the app at layout level

### CSS Strategy
- Use CSS custom properties on `<html>` element driven by a `data-theme` attribute
- Components use theme-aware CSS variables instead of hardcoded colors
- Two sets of variables defined in `globals.css`

### CSS Variables per Theme

**Cyber Noir (default):**
| Variable | Value |
|----------|-------|
| --theme-bg | #050505 |
| --theme-bg-deep | #0a0a1a |
| --theme-primary | #00e5ff |
| --theme-accent | #a855f7 |
| --theme-text | #f0f0f0 |
| --theme-text-muted | rgba(240, 240, 240, 0.6) |

**Glitch Terminal:**
| Variable | Value |
|----------|-------|
| --theme-bg | #000000 |
| --theme-bg-deep | #0a0a0a |
| --theme-primary | #00ff41 |
| --theme-accent | #ff00ff |
| --theme-text | #00ff41 |
| --theme-text-muted | rgba(0, 255, 65, 0.5) |

## Glitch Terminal Visual Identity

### Typography
- All text uses JetBrains Mono (monospace everywhere)
- Headings have CSS glitch effect (chromatic aberration via text-shadow offset animation)

### Effects
- **Scanlines**: CSS overlay with repeating linear-gradient (horizontal lines)
- **Chromatic aberration**: On headings, text-shadow with red/blue offset that jitters
- **Cursor**: Block cursor (blinking rectangle) instead of dot with trail
- **Particles**: Replaced with matrix rain characters (green chars falling)

### Per-Section Changes
- **Navbar**: Green primary, glitch flash on border
- **Hero**: Name has glitch CSS effect, typewriter in green
- **Terminal 3D**: Green/magenta lights instead of cyan/purple
- **Services**: Green borders, glitch flash on hover instead of glow
- **Tech Stack**: Green/magenta color scheme, more visible CRT grid
- **Portfolio**: Green terminal chrome, green dots
- **Contact**: Green links, glitch hover effect

## Terminal Command — switch-theme

### Interaction
- After the normal command cycle completes, a clickeable line appears: `$ switch-theme [click to run]`
- On click, the terminal displays reboot sequence:
  ```
  $ switch-theme
  > shutting down...
  > clearing framebuffer...
  > loading theme: [target theme name]
  > rebooting...
  > ✔ system ready
  ```
- Sequence takes ~1.5 seconds total

### Reboot Overlay
- `src/components/theme-reboot-overlay.tsx`
- Full-screen overlay with static/noise effect
- Appears during reboot sequence, fades out when done
- CSS animation: noise texture rapidly cycling + green/cyan flash

## Files to Create/Modify

### Create
- `src/context/theme-context.tsx` — Theme context + provider
- `src/components/theme-reboot-overlay.tsx` — Reboot transition overlay

### Modify
- `src/app/globals.css` — Add theme CSS variables, scanline overlay, glitch keyframes
- `src/app/[locale]/layout.tsx` — Wrap with ThemeProvider
- `src/components/terminal-3d.tsx` — Add switch-theme command, use theme colors
- `src/components/navbar.tsx` — Use theme variables
- `src/components/hero.tsx` — Use theme variables, conditional glitch effect on name
- `src/components/services.tsx` — Use theme variables
- `src/components/tech-stack.tsx` — Use theme colors in canvas
- `src/components/portfolio.tsx` — Use theme variables
- `src/components/contact.tsx` — Use theme variables
- `src/components/custom-cursor.tsx` — Conditional cursor style per theme
- `src/components/particles.tsx` — Conditional matrix rain vs floating particles
