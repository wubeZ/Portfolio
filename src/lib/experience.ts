import { upwork } from "./socials";

// Work history, newest first. One line per role: the details are in the
// projects above and in the résumé.

export interface Experience {
  role: string;
  company: string;
  // For example "Freelance" or "Full-time".
  employmentType?: string;
  location: string;
  // "YYYY-MM". A missing end date means the role is current.
  startDate: string;
  endDate?: string;
  // A short label next to the role, such as a platform rating, and where it links.
  badge?: string;
  badgeLink?: string;
  summary?: string;
  highlights: string[];
  // Client work within a freelance role, listed under it.
  engagements?: Engagement[];
  techUsed: string[];
}

export interface Engagement {
  client: string;
  // "YYYY-MM". Leave both out for a line that groups shorter jobs.
  startDate?: string;
  endDate?: string;
  detail: string;
}

export const experience: Experience[] = [
  {
    role: "Independent Full-Stack Engineer",
    company: "Upwork",
    employmentType: "Freelance",
    location: "Remote",
    startDate: "2024-02",
    badge: "Top Rated Plus",
    badgeLink: upwork.link,
    summary:
      "A 16-month engagement building fintech and real estate platforms, plus short SvelteKit, Django and Node.js jobs for other clients.",
    highlights: [],
    techUsed: [
      "SvelteKit",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "FastAPI",
      "Django",
      "Docker",
      "Playwright",
      "Vitest",
      "Sanity",
    ],
  },
  {
    role: "Software Engineer",
    company: "Loret Consulting PLC",
    employmentType: "Part-time",
    location: "Remote",
    startDate: "2025-01",
    endDate: "2025-05",
    summary:
      "Built and launched an SEO-optimized website that tripled event sign-ups and raised traffic by 30%.",
    highlights: [],
    techUsed: ["Next.js", "Tailwind CSS"],
  },
  {
    role: "Software Engineer",
    company: "The Quick Company",
    employmentType: "Full-time",
    location: "Dubai, United Arab Emirates · Remote",
    startDate: "2024-03",
    endDate: "2024-12",
    summary:
      "Worked on QuickSync and built an internal monitoring tool that cut support tickets by 60%.",
    highlights: [],
    techUsed: ["Django", "Python", "Redis", "Wix"],
  },
  {
    role: "Head of Education and Software Developer",
    company: "A2SV | Africa to Silicon Valley",
    employmentType: "Part-time",
    location: "Addis Ababa, Ethiopia · Hybrid",
    startDate: "2022-12",
    endDate: "2024-10",
    summary:
      "Led frontend development and trained more than 60 students, five of whom got jobs at Big Tech companies.",
    highlights: [],
    techUsed: ["React", "Next.js", "TypeScript", "Python"],
  },
  {
    role: "Software Engineer",
    company: "Eskalate",
    location: "Addis Ababa, Ethiopia · Hybrid",
    startDate: "2022-06",
    endDate: "2022-12",
    summary:
      "Worked on Lab Connect, a platform that connects doctors with diagnostic labs, and built its search for nearby labs by test type and location.",
    highlights: [],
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
