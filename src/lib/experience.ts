// Work history, newest first. Kept in code for now. The fields follow the
// `experience` schema on the Sanity branch, so the entries can move there later.

export interface Experience {
  role: string;
  company: string;
  // For example "Freelance" or "Full-time".
  employmentType?: string;
  location: string;
  // "YYYY-MM". A missing end date means the role is current.
  startDate: string;
  endDate?: string;
  // A short label next to the role, such as a platform rating.
  badge?: string;
  summary?: string;
  highlights: string[];
  techUsed: string[];
}

export const experience: Experience[] = [
  {
    role: "Full-Stack Software Engineer",
    company: "Upwork",
    employmentType: "Freelance",
    location: "Remote",
    startDate: "2024-02",
    badge: "Top Rated Plus",
    highlights: [
      "Build web applications and APIs for clients around the world, with Next.js, SvelteKit or FastAPI depending on the project.",
      "Hold a 100% Job Success Score across all engagements.",
    ],
    techUsed: ["Next.js", "SvelteKit", "FastAPI"],
  },
  {
    role: "Full-Stack Developer",
    company: "White Label Solution",
    employmentType: "Freelance",
    location: "Riga, Latvia · Remote",
    startDate: "2025-03",
    endDate: "2026-06",
    summary:
      "Built lending and investment funding platforms for fintech and real estate clients.",
    highlights: [
      "Worked across the frontend and the server-side logic.",
      "Planned features and made technical decisions with the team.",
      "Kept on for each new project phase.",
    ],
    techUsed: [
      "SvelteKit",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Sanity",
      "Playwright",
    ],
  },
  {
    role: "Software Engineer",
    company: "Loret Consulting PLC",
    location: "Remote",
    startDate: "2025-01",
    endDate: "2025-05",
    highlights: [
      "Built an SEO-optimized web app to grow the company's online presence.",
    ],
    techUsed: ["Next.js", "Tailwind CSS"],
  },
  {
    role: "Software Engineer",
    company: "The Quick Company",
    employmentType: "Full-time",
    location: "Dubai, United Arab Emirates · Remote",
    startDate: "2024-03",
    endDate: "2024-12",
    highlights: [
      "Worked on the backend of a Django e-commerce platform with more than 10,000 users.",
    ],
    techUsed: ["Django", "Python"],
  },
  {
    role: "Head of Education and Software Developer",
    company: "A2SV | Africa to Silicon Valley",
    employmentType: "Full-time",
    location: "Addis Ababa, Ethiopia · Hybrid",
    startDate: "2022-12",
    endDate: "2024-10",
    highlights: [
      "Led frontend development.",
      "Trained more than 60 students in React, Next.js, TypeScript, and data structures and algorithms as a competitive programming trainer.",
    ],
    techUsed: ["React", "Next.js", "TypeScript", "Python"],
  },
  {
    role: "Software Engineer",
    company: "GDSC AASTU",
    location: "Addis Ababa, Ethiopia",
    startDate: "2023-01",
    endDate: "2023-06",
    highlights: [
      "Built web apps and received a Certificate of Achievement for technical contribution.",
    ],
    techUsed: ["Next.js", "Node.js"],
  },
  {
    role: "Software Engineer",
    company: "Eskalate",
    location: "Addis Ababa, Ethiopia · Hybrid",
    startDate: "2022-06",
    endDate: "2022-12",
    highlights: [
      "Built a search aggregation system for a health-tech platform.",
    ],
    techUsed: ["Node.js", "TypeScript", "MongoDB"],
  },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parseMonth(value: string): { year: number; month: number } {
  const [year, month] = value.split("-").map(Number);
  return { year, month };
}

export function formatMonth(value: string): string {
  const { year, month } = parseMonth(value);
  return `${MONTHS[month - 1]} ${year}`;
}

// Length of a role in whole months, counting both the first and last month,
// the way LinkedIn does. A current role runs to `now`.
export function formatDuration(job: Experience, now: Date): string {
  const start = parseMonth(job.startDate);
  const end = job.endDate
    ? parseMonth(job.endDate)
    : { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1 };
  const total = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years === 1 ? "" : "s"}`);
  if (months) parts.push(`${months} mo${months === 1 ? "" : "s"}`);
  return parts.join(" ");
}

// Whole years since the earliest role started, for the hero's "4+ years".
export function yearsOfExperience(now: Date): number {
  const earliest = experience
    .map((job) => parseMonth(job.startDate))
    .reduce((a, b) => (a.year * 12 + a.month <= b.year * 12 + b.month ? a : b));
  const months =
    (now.getUTCFullYear() - earliest.year) * 12 +
    (now.getUTCMonth() + 1 - earliest.month);
  return Math.floor(months / 12);
}
