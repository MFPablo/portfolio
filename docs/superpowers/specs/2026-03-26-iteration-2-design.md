# Iteration 2 — Portfolio Fixes & Tech Stack Redesign

## Changes Overview

Three changes to the existing Cyber Noir portfolio:

1. **Remove CV download** — remove download buttons from hero and contact sections
2. **Fix Portfolio screenshots** — capture real screenshots, load as 3D textures
3. **Redesign Tech Stack** — vector DB constellation with connections and new AI/ML techs

## 1. Remove CV Download

- Remove "Descargar CV" / "Download CV" button from `hero.tsx`
- Remove "Descargar CV" / "Download CV" button from `contact.tsx`
- Remove `downloadCV` keys from `messages/es.json` and `messages/en.json`
- Keep the CV PDF in `public/` (may be used later)

## 2. Fix Portfolio — Real Screenshots

### Screenshot Capture
- Use Playwright to capture screenshots of all 6 portfolio sites
- Resolution: 1280x720
- Format: webp (or png fallback)
- Save to `public/projects/`:
  - `giulianacovello.webp`
  - `tedi.webp`
  - `movethechain.webp`
  - `fahse3.webp`
  - `mindora.webp`
  - `magallanes.webp`

### 3D Card Texture Loading
- Update `constants.ts` with real image paths
- In `portfolio.tsx`, use `useTexture` from `@react-three/drei` to load screenshots
- Apply texture to the screen plane of each orbiting card
- Keep existing orbit animation, Float, click-to-open behavior

## 3. Tech Stack — Vector DB Constellation

### Concept
Visual representation of a vector database embedding space. Technologies are points/nodes positioned by semantic similarity. Connected by lines showing relationships. Reinforces the AI/ML identity.

### Implementation
- **Canvas 2D** (HTML5 Canvas via `useRef` + `requestAnimationFrame`), not Three.js
- Each node is a circle with the tech name
- Nodes positioned by manually defined coordinates that cluster related technologies
- Lines connect related technologies (low opacity, pulsing glow)
- Background: subtle grid pattern like coordinate space

### Interactions
- **Hover node**: illuminates, connections glow cyan, name appears with glow effect
- **Mouse parallax**: entire field shifts slightly following cursor (gravity effect)
- **Constant float**: nodes have micro-movement (sine wave offset per node)
- **Scroll-triggered entrance**: nodes fade in and scale up when section enters viewport

### Color by Category
| Category | Color | Technologies |
|----------|-------|-------------|
| framework | #00e5ff (cyan) | React, Next.js, TypeScript, JavaScript, Node.js, Deno, Bun, Hono, Express, Vite |
| database | #a855f7 (purple) | MySQL, PostgreSQL, Redis, Prisma, Firebase, Supabase, Pinecone, Weaviate, ChromaDB |
| devops | #4ade80 (green) | Docker, Kubernetes, Vercel, Git |
| testing | #f97316 (orange) | Playwright, Cypress, Selenium, Jest, K6 |
| monitoring | #ec4899 (pink) | Grafana, Prometheus |
| ai | #facc15 (yellow) | Vercel AI SDK, OpenAI API, LangChain, Ollama, LM Studio, Hugging Face, Python, TensorFlow, Anthropic/Claude, RAG, Continue, Whisper, Piper, Resend |

### Node Positioning Strategy
Manually define (x, y) coordinates in a normalized 0-1 space. Cluster by category with some intentional overlap between related groups:
- AI/ML cluster center-right (prominent)
- Frameworks cluster left
- Databases cluster bottom-left
- DevOps cluster top
- Testing cluster bottom-right
- Monitoring near DevOps

### Connections
Define explicit connections between related techs:
- React ↔ Next.js, TypeScript, Vite
- Next.js ↔ Vercel, Prisma, Hono
- Docker ↔ Kubernetes
- Playwright ↔ Cypress, Selenium
- OpenAI ↔ LangChain, Vercel AI SDK, Anthropic
- Whisper ↔ Piper, Hugging Face
- Pinecone ↔ Weaviate, ChromaDB, RAG, LangChain
- Python ↔ TensorFlow, LangChain, Hugging Face
- Supabase ↔ PostgreSQL, Firebase
- Redis ↔ MySQL, PostgreSQL
- Grafana ↔ Prometheus, K6
- Node.js ↔ Express, Hono, Bun, Deno

### Mobile
- Simplified: static positioned nodes without canvas animation
- Grid layout with category grouping
- Tap to highlight connections
