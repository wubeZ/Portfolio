import { getProjects } from "@/sanity/sanity.query";
import { Project } from "./types";

// The projects shown on the site, in order. Most come from Sanity, with copy
// here that replaces the Sanity description; Sanity still holds their links,
// images and tech lists. Sanity projects not listed here don't show.
// CODE_PROJECTS holds projects that aren't in Sanity.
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

// Display order. Titles are the Sanity titles, or the code project titles.
const ORDER = [
  "Lab Connect",
  "Food Truck Finder",
  "A2SV Community Portal",
  "A2SV Champions League",
  "GDSC AASTU Main Site",
  "Create Express Typescript Starter",
  "Hack-A-Code",
];

export interface ShowcaseProject extends Project {
  highlights: string[];
  articleLink?: string;
}

// Projects that aren't in Sanity. They're placed by their position in ORDER.
const CODE_PROJECTS: ShowcaseProject[] = [
  {
    title: "Food Truck Finder",
    description: "A web app for finding food trucks in San Francisco on a map.",
    highlights: [
      "Finds the six nearest approved trucks with a MongoDB geospatial query.",
      "A Django command imports and cleans the city's food truck dataset, including opening hours and menus.",
      "Leaflet map with the visitor's location, and Pytest unit tests.",
    ],
    featured: true,
    techUsed: ["Django", "Python", "MongoDB", "Leaflet", "Pytest"],
    githubLink: "https://github.com/wubeZ/food_truck_finder",
    articleLink:
      "https://medium.com/@wubshet/exploring-san-franciscos-street-food-scene-with-food-truck-finder-2c2a6c05f954",
    backgroundImage: {
      alt: "Food Truck Finder details page with a truck's menu and a map",
      image: "/projects/food-truck-finder.png",
    },
  },
];

export function curateProjects(projects: Project[]): ShowcaseProject[] {
  // Each entry keeps the title it's ordered by, since curation can rename it.
  const fromSanity = projects
    .filter((project) => project.title in CURATED)
    .map((project) => {
      const curation = CURATED[project.title];
      return {
        key: project.title,
        project: {
          ...project,
          title: curation.title ?? project.title,
          description: curation.summary,
          highlights: curation.highlights,
          featured: curation.featured,
          techUsed: curation.techUsed ?? project.techUsed,
        },
      };
    });
  const fromCode = CODE_PROJECTS.map((project) => ({
    key: project.title,
    project,
  }));

  return [...fromSanity, ...fromCode]
    .sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key))
    .map(({ project }) => project);
}

export async function getShowcaseProjects(): Promise<ShowcaseProject[]> {
  return curateProjects(await getProjects());
}
