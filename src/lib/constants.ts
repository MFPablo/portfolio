export const PROJECTS = [
  {
    name: "Giuliana Covello",
    url: "https://giulianacovello.com.ar",
    image: "portfolio/projects/giulianacovello",
  },
  {
    name: "TEDI",
    url: "https://tedi.com.ar/home",
    image: "portfolio/projects/tedi",
  },
  {
    name: "Move the Chain",
    url: "https://movethechain.com",
    image: "portfolio/projects/movethechain",
  },
  {
    name: "FAHSE\u00B3",
    url: "https://fahse3.com.ar",
    image: "portfolio/projects/fahse3",
  },
  {
    name: "Mindora",
    url: "https://mindora.com.ar",
    image: "portfolio/projects/mindora",
  },
  {
    name: "Magallanes GD",
    url: "https://magallanesestudio.com.ar",
    image: "portfolio/projects/magallanes",
  },
] as const;

export interface TechNode {
  name: string;
  category: string;
  x: number; // 0-1 normalized
  y: number; // 0-1 normalized
}

export interface TechConnection {
  from: string;
  to: string;
}

export const TECH_NODES: TechNode[] = [
  // Frameworks - left area
  { name: "React", category: "framework", x: 0.12, y: 0.35 },
  { name: "Next.js", category: "framework", x: 0.18, y: 0.25 },
  { name: "TypeScript", category: "framework", x: 0.08, y: 0.5 },
  { name: "JavaScript", category: "framework", x: 0.05, y: 0.65 },
  { name: "Node.js", category: "framework", x: 0.22, y: 0.55 },
  { name: "Deno", category: "framework", x: 0.15, y: 0.7 },
  { name: "Bun", category: "framework", x: 0.25, y: 0.68 },
  { name: "Hono", category: "framework", x: 0.3, y: 0.45 },
  { name: "Express", category: "framework", x: 0.28, y: 0.6 },
  { name: "Vite", category: "framework", x: 0.1, y: 0.2 },

  // Databases - bottom-left
  { name: "MySQL", category: "database", x: 0.35, y: 0.75 },
  { name: "PostgreSQL", category: "database", x: 0.4, y: 0.85 },
  { name: "Redis", category: "database", x: 0.3, y: 0.85 },
  { name: "Prisma", category: "database", x: 0.25, y: 0.8 },
  { name: "Firebase", category: "database", x: 0.45, y: 0.78 },
  { name: "Supabase", category: "database", x: 0.5, y: 0.88 },

  // Vector DBs - center, bridging DB and AI
  { name: "Pinecone", category: "database", x: 0.55, y: 0.7 },
  { name: "Weaviate", category: "database", x: 0.6, y: 0.75 },
  { name: "ChromaDB", category: "database", x: 0.58, y: 0.82 },

  // DevOps - top
  { name: "Docker", category: "devops", x: 0.4, y: 0.12 },
  { name: "Kubernetes", category: "devops", x: 0.5, y: 0.08 },
  { name: "Vercel", category: "devops", x: 0.3, y: 0.15 },
  { name: "Git", category: "devops", x: 0.45, y: 0.2 },

  // Testing - bottom-right
  { name: "Playwright", category: "testing", x: 0.82, y: 0.78 },
  { name: "Cypress", category: "testing", x: 0.88, y: 0.85 },
  { name: "Selenium", category: "testing", x: 0.92, y: 0.75 },
  { name: "Jest", category: "testing", x: 0.85, y: 0.68 },
  { name: "K6", category: "testing", x: 0.78, y: 0.88 },

  // Monitoring - top-right area near devops
  { name: "Grafana", category: "monitoring", x: 0.6, y: 0.15 },
  { name: "Prometheus", category: "monitoring", x: 0.65, y: 0.1 },

  // AI/ML - center-right (prominent)
  { name: "Vercel AI SDK", category: "ai", x: 0.55, y: 0.4 },
  { name: "OpenAI", category: "ai", x: 0.65, y: 0.35 },
  { name: "Anthropic", category: "ai", x: 0.7, y: 0.42 },
  { name: "LangChain", category: "ai", x: 0.6, y: 0.5 },
  { name: "Ollama", category: "ai", x: 0.75, y: 0.3 },
  { name: "LM Studio", category: "ai", x: 0.82, y: 0.35 },
  { name: "Hugging Face", category: "ai", x: 0.7, y: 0.55 },
  { name: "Python", category: "ai", x: 0.5, y: 0.55 },
  { name: "TensorFlow", category: "ai", x: 0.55, y: 0.62 },
  { name: "RAG", category: "ai", x: 0.65, y: 0.6 },
  { name: "Continue", category: "ai", x: 0.85, y: 0.45 },
  { name: "Whisper", category: "ai", x: 0.78, y: 0.52 },
  { name: "Piper", category: "ai", x: 0.82, y: 0.58 },
  { name: "Resend", category: "ai", x: 0.45, y: 0.35 },
];

export const TECH_CONNECTIONS: TechConnection[] = [
  // Framework connections
  { from: "React", to: "Next.js" },
  { from: "React", to: "TypeScript" },
  { from: "React", to: "Vite" },
  { from: "Next.js", to: "Vercel" },
  { from: "Next.js", to: "Prisma" },
  { from: "Next.js", to: "Hono" },
  { from: "Next.js", to: "TypeScript" },
  { from: "Node.js", to: "Express" },
  { from: "Node.js", to: "Hono" },
  { from: "Node.js", to: "Bun" },
  { from: "Node.js", to: "Deno" },
  { from: "TypeScript", to: "JavaScript" },
  // DB connections
  { from: "Supabase", to: "PostgreSQL" },
  { from: "Supabase", to: "Firebase" },
  { from: "Prisma", to: "MySQL" },
  { from: "Prisma", to: "PostgreSQL" },
  { from: "Redis", to: "MySQL" },
  // DevOps connections
  { from: "Docker", to: "Kubernetes" },
  { from: "Vercel", to: "Git" },
  // Testing connections
  { from: "Playwright", to: "Cypress" },
  { from: "Playwright", to: "Selenium" },
  { from: "Jest", to: "Playwright" },
  // Monitoring connections
  { from: "Grafana", to: "Prometheus" },
  { from: "Grafana", to: "K6" },
  // AI connections
  { from: "OpenAI", to: "LangChain" },
  { from: "OpenAI", to: "Vercel AI SDK" },
  { from: "OpenAI", to: "Anthropic" },
  { from: "Anthropic", to: "Vercel AI SDK" },
  { from: "Anthropic", to: "LangChain" },
  { from: "LangChain", to: "RAG" },
  { from: "LangChain", to: "Python" },
  { from: "Whisper", to: "Piper" },
  { from: "Whisper", to: "Hugging Face" },
  { from: "Piper", to: "Hugging Face" },
  { from: "Hugging Face", to: "Python" },
  { from: "Python", to: "TensorFlow" },
  { from: "Pinecone", to: "RAG" },
  { from: "Pinecone", to: "Weaviate" },
  { from: "Weaviate", to: "ChromaDB" },
  { from: "ChromaDB", to: "RAG" },
  { from: "Ollama", to: "LM Studio" },
  { from: "Ollama", to: "Continue" },
  { from: "LM Studio", to: "Continue" },
  { from: "Vercel AI SDK", to: "Next.js" },
];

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
