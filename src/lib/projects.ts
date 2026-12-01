import { getProjects } from "@/sanity/sanity.query";
import { Project } from "./types";

// The projects shown on the site, in order, with copy that replaces the
// Sanity description. Sanity still holds the links, images and the rest.
// Projects not listed here stay in Sanity but don't show.
interface Curation {
  // Display title, when the one in Sanity needs fixing.
  title?: string;
  summary: string;
  highlights: string[];
  featured: boolean;
  // Replaces the Sanity tech list when that list is longer than the card needs.
  techUsed?: string[];
}

const CURATED: Record<string, Curation> = {
  "Lab Connect": {
    summary:
      "A healthcare platform that connects doctors with diagnostic labs.",
    highlights: [
      "Doctors send lab test orders digitally to the lab each patient chooses.",
      "Runs as a standalone product or as one service inside a healthcare hub.",
    ],
    featured: true,
  },
  "A2SV Community Portal": {
    summary: "The community site for A2SV members.",
    highlights: [
      "Members publish blog posts and share what they've learned.",
      "Data fetching and caching run through RTK Query.",
    ],
    featured: true,
  },
  "A2SV Champions League": {
    summary: "The event site for A2SV's yearly coding competition.",
    highlights: [
      "Covers an interview-based competition between the top performers of A2SV Codewars '23.",
    ],
    featured: true,
  },
  "GDSC AASTU Main Site": {
    summary:
      "A redesign of the main site for the Google Developer Student Club at AASTU.",
    highlights: [
      "React frontend with an Express API.",
      "Data stored in MySQL on PlanetScale.",
    ],
    featured: true,
  },
  "Create Express Typescript Starter": {
    title: "Create Express TypeScript Starter",
    summary: "An npm package that sets up an Express API in TypeScript.",
    highlights: [
      "Comes with Mongoose, Pino logging, and Jest with SuperTest.",
      "ESLint, Prettier, Husky and a GitHub Actions CI workflow are set up.",
    ],
    featured: false,
    techUsed: ["TypeScript", "Node.js", "Express.js", "MongoDB", "Jest"],
  },
  "Hack-A-Code": {
    summary:
      "An offline app for learning data structures and algorithms, for students without reliable internet.",
    highlights: [
      "Desktop app built with Electron.",
      "A local Express server and SQLite keep everything working offline.",
    ],
    featured: false,
  },
};

const ORDER = Object.keys(CURATED);

export interface ShowcaseProject extends Project {
  highlights: string[];
}

export function curateProjects(projects: Project[]): ShowcaseProject[] {
  return projects
    .filter((project) => project.title in CURATED)
    .sort((a, b) => ORDER.indexOf(a.title) - ORDER.indexOf(b.title))
    .map((project) => {
      const curation = CURATED[project.title];
      return {
        ...project,
        title: curation.title ?? project.title,
        description: curation.summary,
        highlights: curation.highlights,
        featured: curation.featured,
        techUsed: curation.techUsed ?? project.techUsed,
      };
    });
}

export async function getShowcaseProjects(): Promise<ShowcaseProject[]> {
  return curateProjects(await getProjects());
}
