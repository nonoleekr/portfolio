import type { SkillCategory } from "@/types";

export const featuredLanguages = ["TypeScript", "JavaScript", "Python", "Java", "Dart"];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    description: "Programming languages used in projects and coursework.",
    icon: "Code2",
    skills: [
      { name: "Python", icon: "python", level: "advanced" },
      { name: "Java", icon: "java", level: "advanced" },
      { name: "Kotlin", icon: "kotlin", level: "proficient" },
      { name: "Dart", icon: "dart", level: "proficient" },
      { name: "JavaScript", icon: "javascript", level: "advanced" },
      { name: "TypeScript", icon: "typescript", level: "advanced" },
      { name: "SQL", icon: "sql", level: "proficient" },
      { name: "C++", icon: "cplusplus", level: "proficient" },
      { name: "Swift", icon: "swift", level: "learning" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces for web and mobile.",
    icon: "LayoutTemplate",
    skills: [
      { name: "React", icon: "react", level: "advanced" },
      { name: "Next.js", icon: "nextdotjs", level: "advanced" },
      { name: "Flutter", icon: "flutter", level: "proficient" },
      { name: "Tailwind CSS", icon: "tailwindcss", level: "advanced" },
      { name: "HTML", icon: "html5", level: "advanced" },
      { name: "CSS", icon: "css3", level: "advanced" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs, services, and data.",
    icon: "Server",
    skills: [
      { name: "Node.js", icon: "nodejs", level: "advanced" },
      { name: "Express", icon: "express", level: "proficient" },
      { name: "Firebase", icon: "firebase", level: "proficient" },
      { name: "SQLite", icon: "sqlite", level: "proficient" },
      { name: "PostgreSQL", icon: "postgresql", level: "proficient" },
      { name: "Supabase", icon: "supabase", level: "proficient" },
      { name: "Prisma", icon: "prisma" },
      { name: "WebSockets", icon: "websockets" },
      { name: "REST APIs", icon: "rest-api", level: "advanced" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    description: "Applied machine learning and LLM tooling.",
    icon: "BrainCircuit",
    skills: [
      { name: "TensorFlow", icon: "tensorflow", level: "proficient" },
      { name: "TensorFlow Lite", icon: "tensorflow", level: "proficient" },
      { name: "Scikit-learn", icon: "scikitlearn", level: "proficient" },
      { name: "Hugging Face", icon: "huggingface", level: "proficient" },
      { name: "OpenAI APIs", icon: "openai", level: "advanced" },
      { name: "Prompt Engineering", icon: "prompt-engineering", level: "advanced" },
      { name: "RAG", icon: "rag", level: "proficient" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Offensive security and CTF tooling.",
    icon: "ShieldHalf",
    skills: [
      { name: "Burp Suite", icon: "burpsuite", level: "proficient" },
      { name: "Wireshark", icon: "wireshark", level: "proficient" },
      { name: "Ghidra", icon: "ghidra", level: "learning" },
      { name: "Hashcat", icon: "hashcat", level: "proficient" },
      { name: "John the Ripper", icon: "john-the-ripper", level: "proficient" },
      { name: "SQLMap", icon: "sqlmap", level: "proficient" },
      { name: "Gobuster", icon: "gobuster", level: "proficient" },
      { name: "FFUF", icon: "ffuf", level: "proficient" },
    ],
  },
  {
    id: "tools",
    title: "Testing & Tools",
    description: "Automated testing, development, deployment, and collaboration.",
    icon: "Wrench",
    skills: [
      { name: "Git", icon: "git", level: "advanced" },
      { name: "GitHub", icon: "github", level: "advanced" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Vitest", icon: "vitest" },
      { name: "Playwright", icon: "playwright" },
      { name: "Cisco Packet Tracer", icon: "cisco" },
      { name: "Docker", icon: "docker", level: "proficient" },
      { name: "VS Code", icon: "vscode", level: "advanced" },
      { name: "Linux", icon: "linux", level: "advanced" },
      { name: "WSL", icon: "windows", level: "advanced" },
      { name: "Obsidian", icon: "obsidian", level: "advanced" },
      { name: "Postman", icon: "postman", level: "advanced" },
      { name: "Figma", icon: "figma", level: "proficient" },
    ],
  },
];

/** Shown in the scrolling row under the homepage intro, in this order. */
const featuredSkillNames = [
  ...featuredLanguages,
  "React", "Next.js", "Flutter", "Tailwind CSS", "Node.js", "Firebase",
  "PostgreSQL", "Supabase", "TensorFlow", "Docker", "Git", "Linux", "Figma",
];

export const featuredSkills = featuredSkillNames.map((name) => {
  const skill = skillCategories.flatMap((category) => category.skills).find((item) => item.name === name);
  if (!skill) throw new Error(`Featured skill "${name}" is missing from skillCategories`);
  return skill;
});
