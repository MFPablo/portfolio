# Cyber Noir — Pablo Manfredi Portfolio

## Overview

Personal portfolio and services page for Pablo Manfredi, full stack developer based in Buenos Aires. The site promotes web development services, showcases past projects, and provides a CV download. The design identity is "Cyber Noir" — dark, glowing, experimental, with attitude.

## Architecture

- **Framework**: Next.js 14+ with App Router, TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **3D**: Three.js via React Three Fiber + Drei
- **i18n**: next-intl (ES/EN with toggle)
- **Deployment**: Vercel
- **Single page**: Smooth scroll between sections, no sub-pages

## Visual Identity

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| bg-deep | #050505 → #0a0a1a | Background gradient |
| cyan | #00e5ff | Primary accent, glows, CTAs |
| purple | #a855f7 | Secondary accent |
| text | #f0f0f0 | Body text |
| text-muted | #f0f0f0 @ 60% opacity | Secondary text |

### Typography
| Role | Font | Notes |
|------|------|-------|
| Display/Headings | Space Grotesk (variable) | Extreme weights, shimmer/glow effects |
| Code/Terminal | JetBrains Mono | Used in terminal 3D and code snippets |
| Body | Inter | Opacity-based hierarchy |

### Global Effects
- **Noise texture overlay**: Subtle grain on the dark background for depth
- **Floating particles**: Constant, slow, ambient particles across the page
- **Custom cursor**: Dot with light trail that follows mouse movement
- **Glow**: Box shadows with cyan/purple radiating light on interactive elements

## Sections

### Navbar
- Sticky, transparent with backdrop blur
- Links: Hero, Servicios, Tech Stack, Portfolio, Contacto
- Language toggle (ES/EN) on the right
- Auto-hide on scroll down, reveal on scroll up

### 1. Hero
- **Name**: "PABLO MANFREDI" in large display type with shimmer effect (light sweeping across letters)
- **Subtitle**: Typewriter effect cycling through roles: "Full Stack Developer" → "Automation Engineer" → "API Architect"
- **Terminal 3D**: Floating interactive 3D monitor/console, center-right position
  - Gentle auto-rotation, reacts to mouse position (parallax tilt)
  - Screen displays running commands: `npm run test ✓`, `deploying to vercel...`, `k8s pods running`, `prisma migrate deploy`, etc.
  - Light particles floating around the terminal
  - Built with React Three Fiber + Drei
- **CTA**: "Download CV" button with glow effect
- **Scroll indicator**: Animated arrow/chevron at the bottom

### 2. Servicios
- Section title with glow effect
- 3-4 service cards with animated glowing borders on hover
- Each card: minimal icon + title + short description
- Cards have subtle levitation micro-animation (floating up/down)
- Services:
  - **Full Stack Development**: React, Next.js, TypeScript — modern web apps
  - **Automation & Testing**: Playwright, Cypress, Selenium, E2E pipelines
  - **API & Backend Architecture**: REST APIs, serverless (Hono), message queues (Redis)
  - **DevOps & Infrastructure**: Docker, Kubernetes, CI/CD, Vercel

### 3. Tech Stack
- Technologies float in pseudo-3D space with mouse parallax
- No rigid grid — cloud-like arrangement, organic feel
- Each tech: icon/logo that glows on hover + name appears
- Technologies:
  - **Languages/Frameworks**: React, Next.js, TypeScript, JavaScript, Node.js, Deno, Bun, Hono, Express
  - **Databases**: MySQL, PostgreSQL, Redis, Prisma, Firebase
  - **DevOps**: Docker, Kubernetes, Vercel, Git
  - **Testing**: Playwright, Cypress, Selenium, Jest, K6
  - **Monitoring**: Grafana, Prometheus

### 4. Portfolio
- Interactive 3D gallery — project cards orbit/float slowly in space
- Each project: screenshot thumbnail + name
- On click: opens external link in new tab
- On hover: card illuminates with glow
- Projects:
  - giulianacovello.com.ar
  - tedi.com.ar
  - movethechain.com
  - fahse3.com.ar
  - mindora.com.ar
  - magallanesgd.vercel.app

### 5. Contacto
- Title + short invitation text
- 3 links with icons and glow hover effects:
  - **WhatsApp**: +54 11 3760 4148
  - **Email**: manfredipablof@gmail.com
  - **GitHub**: github.com/mfpablo
- "Download CV" button (duplicated from hero)

## i18n Strategy

- next-intl with JSON message files (`messages/en.json`, `messages/es.json`)
- Default locale: ES
- Toggle in navbar switches language
- All UI text externalized to message files
- CV file is the same for both languages (Spanish PDF)

## Assets Required

- CV PDF file (already exists: MANFREDI_PABLO_CV_ES.pdf)
- Screenshots of portfolio projects (to be captured)
- Tech stack icons/logos (use simple-icons or devicons)
- No custom images needed — all visual identity comes from code effects

## Performance Considerations

- Three.js scenes lazy-loaded (dynamic import)
- Particles and 3D effects reduced/disabled on mobile for performance
- Framer Motion animations respect `prefers-reduced-motion`
- Images optimized with next/image
- Fonts loaded with next/font

## Responsive Strategy

- Desktop: Full 3D effects, floating particles, custom cursor
- Tablet: Reduced particle count, simplified 3D
- Mobile: 3D terminal simplified to 2D animated version, gallery becomes scrollable cards, no custom cursor, reduced animations
