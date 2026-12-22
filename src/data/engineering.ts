import { professionalProfile } from "./professional";

export const coreTechnologies = professionalProfile.primaryStack;

export const engineeringAreas = [
  {
    id: "frontend",
    translationKey: "frontend",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "React Router",
    ],
    capabilities: [],
  },
  {
    id: "backend",
    translationKey: "backend",
    technologies: ["Node.js", "NestJS", "Prisma ORM"],
    capabilities: ["restApis", "frontendBackendIntegration", "validation"],
  },
  {
    id: "data",
    translationKey: "data",
    technologies: ["PostgreSQL"],
    capabilities: ["dataModeling"],
  },
  {
    id: "cloud",
    translationKey: "cloud",
    technologies: ["AWS", "Linux"],
    capabilities: [],
  },
  {
    id: "engineering",
    translationKey: "engineering",
    technologies: [
      "Git",
      "GitHub",
      "Claude Code",
      "ChatGPT",
      "Gemini",
      "Jest",
      "Vitest",
      "Testing Library",
    ],
    capabilities: [
      "requirements",
      "businessRules",
      "technicalDocumentation",
      "componentization",
      "testingFundamentals",
      "tddWhenApplicable",
    ],
  },
  {
    id: "delivery",
    translationKey: "delivery",
    technologies: [
      "npm",
      "ESLint",
      "Docker",
      "Docker Compose",
      "Vercel",
    ],
    capabilities: [],
  },
] as const;

export const systemOverview = [
  { id: "languages", translationKey: "languages", valueKey: "bilingual" },
  { id: "missions", translationKey: "missions", valueKey: "threeProjects" },
  {
    id: "engineering",
    translationKey: "engineering",
    valueKey: "matrixAndLog",
  },
] as const;
