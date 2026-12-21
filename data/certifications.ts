import type { Award, Certification } from "@/types";

const ministry = "Ministry of Digital Malaysia";

export const certifications: Certification[] = [
  { id: "blockchain", title: "Introduction to Blockchain", organization: ministry, date: "2026-09" },
  { id: "cloud", title: "Introduction to Cloud Computing", organization: ministry, date: "2026-09" },
  { id: "cybersecurity", title: "Introduction to Cybersecurity", organization: ministry, date: "2026-09" },
  { id: "gen-ai", title: "Introduction to Generative AI", organization: ministry, date: "2026-09" },
  { id: "quantum", title: "Introduction to Quantum Computing", organization: ministry, date: "2026-09" },
  { id: "ai", title: "Introduction to Artificial Intelligence", organization: ministry, date: "2026-08" },
  {
    id: "ucsi-ctf",
    title: "Certificate of Participation in CTF Hackathon",
    organization: "UCSI University",
    date: "2025-11",
  },
  {
    id: "future-ready",
    title: "Certification of Participation in Future Ready Hackathon",
    organization: "Kabel",
    date: "2025-10",
  },
  {
    id: "foundational-csharp",
    title: "Foundational C# with Microsoft",
    organization: "freeCodeCamp",
    date: "2025-09",
  },
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    organization: "freeCodeCamp",
    date: "2024-06",
    credentialUrl: "https://www.freecodecamp.org/certification/nonoleekr/responsive-web-design",
  },
];

export const awards: Award[] = [
  {
    id: "svp-treasury-2026",
    title: "Certificate of Appreciation - Corporate Engagement & Treasury",
    issuer: "UCSI Student Volunteerism Programme",
    date: "2026-12",
    description: "Recognized for service in Corporate Engagement & Treasury during 2026.",
  },
  {
    id: "ucsi-deans-list",
    title: "Dean's List",
    issuer: "UCSI University",
    date: "2025-05",
    description: "Earned with a GPA of 3.55.",
  },
];
