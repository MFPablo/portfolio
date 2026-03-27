export const PROJECTS = [
  {
    name: "Giuliana Covello",
    url: "https://giulianacovello.com.ar",
    image: "/projects/placeholder.svg",
  },
  {
    name: "TEDI",
    url: "https://tedi.com.ar/home",
    image: "/projects/placeholder.svg",
  },
  {
    name: "Move the Chain",
    url: "https://movethechain.com",
    image: "/projects/placeholder.svg",
  },
  {
    name: "FAHSE\u00B3",
    url: "https://www.fahse3.com.ar",
    image: "/projects/placeholder.svg",
  },
  {
    name: "Mindora",
    url: "https://mindora.com.ar",
    image: "/projects/placeholder.svg",
  },
  {
    name: "Magallanes GD",
    url: "https://magallanesgd.vercel.app",
    image: "/projects/placeholder.svg",
  },
] as const;

export const TECH_STACK = [
  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "TypeScript", category: "framework" },
  { name: "JavaScript", category: "framework" },
  { name: "Node.js", category: "framework" },
  { name: "Deno", category: "framework" },
  { name: "Bun", category: "framework" },
  { name: "Hono", category: "framework" },
  { name: "Express", category: "framework" },
  { name: "MySQL", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Redis", category: "database" },
  { name: "Prisma", category: "database" },
  { name: "Firebase", category: "database" },
  { name: "Docker", category: "devops" },
  { name: "Kubernetes", category: "devops" },
  { name: "Vercel", category: "devops" },
  { name: "Git", category: "devops" },
  { name: "Playwright", category: "testing" },
  { name: "Cypress", category: "testing" },
  { name: "Selenium", category: "testing" },
  { name: "Jest", category: "testing" },
  { name: "K6", category: "testing" },
  { name: "Grafana", category: "monitoring" },
  { name: "Prometheus", category: "monitoring" },
] as const;

export const SERVICES = [
  { key: "fullstack", icon: "code" },
  { key: "automation", icon: "test" },
  { key: "api", icon: "api" },
  { key: "devops", icon: "infra" },
] as const;

export const CONTACT = {
  whatsapp: "https://wa.me/5491137604148",
  email: "manfredipablof@gmail.com",
  github: "https://github.com/mfpablo",
} as const;

export const TERMINAL_COMMANDS = [
  { text: "$ npm run test", delay: 0 },
  { text: "  PASS  src/api/routes.test.ts", delay: 800 },
  { text: "  PASS  src/auth/session.test.ts", delay: 1200 },
  { text: "  Tests: 24 passed, 24 total", delay: 1800 },
  { text: "", delay: 2200 },
  { text: "$ docker compose up -d", delay: 2500 },
  { text: "  \u2714 Container redis started", delay: 3000 },
  { text: "  \u2714 Container postgres started", delay: 3300 },
  { text: "  \u2714 Container app started", delay: 3600 },
  { text: "", delay: 4000 },
  { text: "$ kubectl get pods", delay: 4300 },
  { text: "  NAME              READY   STATUS", delay: 4800 },
  { text: "  api-7d4b8c        1/1     Running", delay: 5100 },
  { text: "  worker-3f2a1      1/1     Running", delay: 5400 },
  { text: "", delay: 5800 },
  { text: "$ prisma migrate deploy", delay: 6100 },
  { text: "  Applying migration 20240315_add_users", delay: 6600 },
  { text: "  \u2714 Migration applied successfully", delay: 7200 },
  { text: "", delay: 7600 },
  { text: "$ vercel --prod", delay: 7900 },
  { text: "  Deploying to production...", delay: 8400 },
  { text: "  \u2714 Ready: https://app.vercel.app", delay: 9200 },
] as const;
