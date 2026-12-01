import { getProjects } from "@/sanity/sanity.query";
import { Project } from "./types";

// The projects shown on the site, in order. Most come from Sanity, with copy
// here that replaces the Sanity description; Sanity still holds their links,
// images and tech lists. Sanity projects not listed here don't show.
// CODE_PROJECTS holds projects that aren't in Sanity.
interface Curation {
  // Display title, when the one in Sanity needs fixing.
  title?: string;
  // Label for the site link, when it isn't a live site.
  siteLabel?: string;
  summary: string;
  highlights: string[];
  featured: boolean;
  // Replaces the Sanity tech list when that list is longer than the card needs.
  techUsed?: string[];
  // A flat screenshot in public/projects/, used instead of the Sanity image so
  // every card has the same treatment.
  screenshot?: { src: string; alt: string };
  // The site is no longer online, so the card shows no live site link.
  offline?: boolean;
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
    screenshot: {
      src: "/projects/lab-connect.png",
      alt: "Lab Connect home page with the Order test button",
    },
    offline: true,
  },
  "A2SV Community Portal": {
    summary: "The community site for A2SV members.",
    highlights: [
      "Members publish blog posts and share what they've learned.",
      "Data fetching and caching run through RTK Query.",
    ],
    featured: true,
    screenshot: {
      src: "/projects/a2sv-community-portal.png",
      alt: "A2SV Community Portal home page",
    },
  },
  "Create Express Typescript Starter": {
    title: "Create Express TypeScript Starter",
    siteLabel: "npm",
    summary: "An npm package that sets up an Express API in TypeScript.",
    highlights: [
      "Published on npm, with close to 900 downloads.",
      "Sets up Mongoose, Pino, Jest with SuperTest, ESLint, Prettier, Husky and GitHub Actions CI.",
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
  "Food Truck Finder",
  "Lab Connect",
  "A2SV Community Portal",
  "Create Express Typescript Starter",
  "Hack-A-Code",
];

export interface ShowcaseProject extends Project {
  highlights: string[];
  articleLink?: string;
  siteLabel?: string;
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
          siteLabel: curation.siteLabel,
          siteLink: curation.offline ? undefined : project.siteLink,
          backgroundImage: curation.screenshot
            ? {
                image: curation.screenshot.src,
                alt: curation.screenshot.alt,
              }
            : project.backgroundImage,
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
