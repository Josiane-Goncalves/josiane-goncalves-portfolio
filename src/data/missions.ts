export const missionStatuses = [
  "documenting",
  "inDevelopment",
  "operational",
  "paused",
  "caseStudy",
  "planned",
] as const;

export const missionSectionKeys = [
  "context",
  "problem",
  "solution",
  "requirements",
  "architecture",
  "frontend",
  "backend",
  "api",
  "database",
  "testing",
  "security",
  "documentation",
  "deployment",
  "challenges",
  "learnings",
] as const;

export type MissionStatus = (typeof missionStatuses)[number];
export type MissionSectionKey = (typeof missionSectionKeys)[number];
export type MissionTranslationKey =
  | "medAsset"
  | "novaTech"
  | "portfolio";

export type MissionVersion = {
  id: string;
  technologies: readonly string[];
  translationKey: string;
};

export type Mission = {
  id: string;
  slug: string;
  code: `MISSION ${string}`;
  translationKey: MissionTranslationKey;
  status?: MissionStatus;
  technologies: readonly string[];
  sections: readonly MissionSectionKey[];
  versions?: readonly MissionVersion[];
  repositoryUrl?: string;
  liveUrl?: string;
};

export const missions: readonly Mission[] = [
  {
    id: "medasset",
    slug: "medasset",
    code: "MISSION 001",
    translationKey: "medAsset",
    status: "inDevelopment",
    technologies: [
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Jest",
    ],
    sections: [
      "context",
      "problem",
      "solution",
      "architecture",
      "testing",
      "learnings",
    ],
    repositoryUrl: "https://github.com/Josiane-Goncalves/medasset",
  },
  {
    id: "nova-tech",
    slug: "nova-tech",
    code: "MISSION 002",
    translationKey: "novaTech",
    status: "caseStudy",
    technologies: [
      "AWS",
      "CloudFront",
      "S3",
      "API Gateway",
      "Lambda",
      "DynamoDB",
      "draw.io",
    ],
    sections: [
      "context",
      "problem",
      "solution",
      "architecture",
      "security",
      "learnings",
    ],
    repositoryUrl:
      "https://github.com/Josiane-Goncalves/nova-tech-aws-architecture",
  },
  {
    id: "portfolio",
    slug: "portfolio",
    code: "MISSION 003",
    translationKey: "portfolio",
    status: "operational",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "i18next",
      "Vitest",
    ],
    sections: ["context", "solution", "frontend", "testing"],
    repositoryUrl:
      "https://github.com/Josiane-Goncalves/josiane-goncalves-portfolio",
    liveUrl: "https://josiane-goncalves-portfolio.vercel.app/",
  },
];
