import type { EducationItem, ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "exp-svp-treasurer",
    type: "volunteer",
    title: "Treasurer",
    organization: "SVP Club, UCSI Student Volunteerism Programme",
    location: "Kuala Lumpur",
    startDate: "January 2026",
    endDate: "December 2026",
    description:
      "Managed club finances through the Corporate Engagement & Treasury team, including budget planning, financial reporting, and transaction reconciliation.",
    summary: "Treasury management and AI-assisted transaction logging.",
    metrics: [
      { value: "RM16,520", shortValue: "RM16.5k", label: "Incoming event funds" },
      { value: "RM7,345", shortValue: "RM7.3k", label: "SVP activity income" },
      { value: "+193%", label: "Health Week revenue growth" },
    ],
    highlights: [
      "Managed RM16,520 in incoming event funds, including collaborative events, a 233% increase compared with 2025.",
      "Recorded RM7,345 in SVP activity income, representing 48% year-on-year growth, excluding funds held for other clubs.",
      "Supported 193% revenue growth for Health Week, with 289 participant registrations.",
      "Built an AI-assisted workflow for automated transaction alerts, spreadsheet logging, and reconciliation, with financial checks under human review.",
    ],
    tech: ["Financial reporting", "Budget management", "Workflow automation"],
  },
  {
    id: "exp-youthstoday-2026",
    type: "internship",
    title: "IT Intern",
    organization: "YouthsToday.com",
    location: "Selangor",
    startDate: "January 2026",
    endDate: "May 2026",
    description: "Collaborated with fellow interns to prototype advanced search filters addressing limitations in the existing search functionality.",
    summary: "Prototyped advanced search filters with JavaScript and sample SQL queries.",
    previewVideo: {
      src: "/videos/search-filters-demo.mp4",
      poster: "/videos/search-filters-poster.png",
      title: "Search filters sample prototype",
      sampleUrl: "/demos/search-filters.html",
    },
    highlights: [
      "Designed and prototyped enhanced search functionality using JavaScript and sample SQL queries.",
      "Supported project communication, scheduling, and operational requirements across digital initiatives.",
    ],
    tech: ["JavaScript", "SQL", "Prototyping", "Team collaboration"],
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
    degree: "Bachelor of CS (Honours) - Mobile Computing & Networking",
    startDate: "September 2024",
    endDate: "May 2027",
    gpa: "3.43",
    description:
      "Focused on mobile application development and computer networking. CGPA: 3.43. Earned the Dean's List for May 2025 with a GPA of 3.55. Participated in the UCSI CTF Hackathon in 2025 and developed an AI agent to help analyze and solve Capture the Flag challenges at the 2026 event.",
  },
  {
    id: "edu-ucsi-diploma",
    institution: "UCSI University",
    degree: "Diploma in Information Technology",
    startDate: "September 2021",
    endDate: "May 2024",
    gpa: "3.39",
    description:
      "Graduated with a CGPA of 3.39. Built a foundation in Python, Java, programming logic, and web development. Contributed to a KABEL Collaboration Future Ready Hackathon project addressing real-world business challenges.",
  },
];
