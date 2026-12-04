import { upwork } from "./socials";

// Work history, newest first.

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
    highlights: [],
    engagements: [
      {
        client: "White Label Solution, Riga, Latvia",
        startDate: "2025-03",
        endDate: "2026-06",
        detail:
          "Lending and investment funding platforms for fintech and real estate clients. One engagement of more than 2,500 hours, kept on for each new project phase.",
      },
      {
        client: "Other clients",
        detail:
          "SvelteKit and Sanity CMS builds, Python and Django backends, and Node.js API fixes. Short fixed-scope jobs taken outside working hours alongside employed roles.",
      },
    ],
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
    highlights: [
      "Built and launched an SEO-optimized website that tripled event sign-ups.",
      "Refined the UX with stakeholders, raising traffic by 30% and lowering bounce rates.",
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
      "Built the Wix integration for QuickSync, the company's Django platform that syncs inventory, products and orders across online stores.",
      "Worked with the team on Redis-based locking that fixed race conditions in inventory updates, keeping stock consistent across sales channels.",
      "Built an internal monitoring tool that detects data inconsistencies across platforms, cutting support tickets by 60%.",
      "The platform served more than 10,000 users and synced 2.8 million products and 256,000 orders in 2024.",
    ],
    techUsed: ["Django", "Python", "Redis", "Wix"],
  },
  {
    role: "Head of Education and Software Developer",
    company: "A2SV | Africa to Silicon Valley",
    employmentType: "Part-time",
    location: "Addis Ababa, Ethiopia · Hybrid",
    startDate: "2022-12",
    endDate: "2024-10",
    highlights: [
      "Led frontend development.",
      "Trained more than 60 students in two cohorts on React, TypeScript and competitive programming. Five got jobs at Big Tech companies, and a team placed 2nd in a national hackathon.",
      "Automated student progress tracking by pulling LeetCode and Codeforces data with Python and Apps Script.",
    ],
    techUsed: ["React", "Next.js", "TypeScript", "Python"],
  },
  {
    role: "Software Engineer",
    company: "Eskalate",
    location: "Addis Ababa, Ethiopia · Hybrid",
    startDate: "2022-06",
    endDate: "2022-12",
    highlights: [
      "Worked on Lab Connect, a platform that connects doctors with diagnostic labs, and built its search for nearby labs by test type and location.",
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
