import type { EducationItem, ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "exp-svp-treasurer",
    type: "volunteer",
    title: "Treasurer",
    organization: "SVP Club, UCSI Student Volunteerism Programme",
    location: "Kuala Lumpur",
    endDate: "Present",
    description:
      "Manage club finances, including budget planning, expense tracking, reimbursements, and financial reporting.",
    highlights: [
      "Oversee budgets and expenditures for more than 10 club events in coordination with organizing committees.",
      "Helped increase annual club profit from RM700 in 2025 to approximately RM3,000 in 2026, a 328.6% year-over-year increase.",
    ],
    tech: ["Financial reporting", "Budget management", "Event planning"],
  },
  {
    id: "exp-youthstoday-2026",
    type: "internship",
    title: "Digital Marketing & IT Intern (Second Internship)",
    organization: "YouthsToday.com",
    location: "Selangor",
    startDate: "January 2026",
    endDate: "May 2026",
    description: "Researched and assessed more than 100 potential influencers for marketing collaborations.",
    highlights: [
      "Coordinated outreach and an on-site marketing project involving more than 50 influencers.",
      "Supported project communication, scheduling, and operational requirements across marketing and digital initiatives.",
    ],
    tech: ["Marketing", "Project management", "Stakeholder communication"],
  },
  {
    id: "exp-shabu-shabuyo",
    type: "employment",
    title: "Service Crew / Restaurant Server",
    organization: "Shabu Shabuyo",
    location: "One Utama Shopping Centre",
    startDate: "May 2025",
    endDate: "June 2025",
    description: "Provided table service, explained menu items, and supported customers with their selections.",
    highlights: [
      "Recorded orders using a digital ordering system and processed cashless and cash payments.",
      "Maintained clean, organized dining and service areas while supporting busy service periods.",
    ],
    tech: ["Customer service", "Communication", "Point-of-sale systems"],
  },
  {
    id: "exp-youthstoday-2023",
    type: "internship",
    title: "Digital Marketing & IT Intern",
    organization: "YouthsToday.com",
    location: "Selangor",
    startDate: "September 2023",
    endDate: "January 2024",
    description: "Coordinated project workflows, updates, requirements, and follow-ups for marketing initiatives.",
    highlights: [
      "Monitored website functionality and supported improvements to the user experience.",
      "Researched and prototyped a proposed website feature.",
    ],
    tech: ["Web development", "Project management", "Digital marketing"],
  },
  {
    id: "exp-ninjaz",
    type: "employment",
    title: "Sales Assistant",
    organization: "Ninjaz Malaysia Sdn. Bhd.",
    location: "Kuala Lumpur",
    startDate: "November 2022",
    endDate: "December 2022",
    description: "Advised customers on suitable mobile accessories based on their devices, needs, and budget.",
    highlights: [
      "Explained product features, pricing, promotions, and alternatives to support purchase decisions.",
      "Processed payments and maintained inventory, product displays, and store organization.",
    ],
    tech: ["Sales", "Customer service", "Inventory management"],
  },
];

export const education: EducationItem[] = [
  {
    id: "edu-ucsi-bachelor",
    institution: "UCSI University",
    degree: "Bachelor of Computer Science (Honours)",
    field: "Mobile Computing & Networking",
    startDate: "September 2024",
    endDate: "May 2027",
    description:
      "Focused on mobile application development and computer networking. Current grade: 3.43. Earned the Dean's List for May 2025 with a GPA of 3.55. Participated in the UCSI CTF Hackathon in 2025 and developed an AI agent to help analyze and solve Capture the Flag challenges at the 2026 event.",
  },
  {
    id: "edu-ucsi-diploma",
    institution: "UCSI University",
    degree: "Diploma in Information Technology",
    startDate: "September 2021",
    endDate: "April 2024",
    description:
      "Graduated with a grade of 3.39. Built a foundation in Python, Java, programming logic, and web development. Contributed to a KABEL Collaboration Future Ready Hackathon project addressing real-world business challenges.",
  },
];
