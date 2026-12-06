import { Project } from "./types";

// The projects shown on the site, in display order. Each is a text row:
// what it is, what I built, the tech and the links.
export const projects: Project[] = [
  {
    // Client names stay private, so this entry has no links.
    title: "Fintech investment platforms",
    context: "Client work · 2025–2026",
    description:
      "Three investment and lending platforms for finance and real estate companies, built over a 16-month, 2,500+ hour engagement through White Label Solution.",
    outcome:
      "I built across all three, from the investor screens to the database, and the agency renewed my contract twice.",
    highlights: [
      "Worked full-stack in SvelteKit and TypeScript: the investor-facing UI, the investment flows and the server code on PostgreSQL (Neon), with Prisma for migrations and Kysely for queries.",
      "Streamed live video on the real estate platforms with FFmpeg on a VPS, and deployed with Docker.",
      "Wrote Playwright end-to-end tests and Vitest unit tests, and kept Lighthouse performance scores above 94.",
    ],
    parts: [
      {
        name: "Lending platform",
        description:
          "Asset-backed funding for game and app studios, with direct investor communication.",
      },
      {
        name: "Real estate investment platform",
        description:
          "Investors fund a developer's own construction and rental projects.",
      },
      {
        name: "Loan claims marketplace",
        description:
          "Investors buy claim rights on real estate development loans, with payout or compound interest.",
      },
    ],
    techUsed: [
      "SvelteKit",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Docker",
      "Playwright",
      "Vitest",
    ],
  },
  {
    title: "Chairside",
    context: "Open source · 2026",
    description:
      "A multi-tenant CRM for salon companies, from single salons to chains. It covers the appointment calendar, client records, online booking, payments and reports.",
    outcome:
      "I built it from the requirements up, with each salon company's data kept separate from every other's.",
    highlights: [
      "Keeps each company's data separate with PostgreSQL row-level security. The app connects as a role that can't bypass it, so a query that forgets a filter returns nothing. 59 tests check the isolation.",
      "Blocks double-booking in the database with an exclusion constraint. Times are stored in UTC and shown in each location's time zone.",
      "About 460 unit and database tests and 130 Playwright tests run in CI on every push, including axe accessibility scans in light and dark mode.",
    ],
    techUsed: [
      "SvelteKit",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle",
      "Playwright",
      "Vitest",
      "Docker",
    ],
    githubLink: "https://github.com/wubeZ/chairside",
  },
  {
    title: "QuickSync",
    context: "Product at The Quick Company · 2024",
    description:
      "Multichannel inventory sync for online sellers. Sell an item on one shop and its stock updates on the others.",
    outcome:
      "More than 27,000 sellers use it across 13 platforms, including Shopify, Amazon, Etsy and eBay.",
    highlights: [
      "Built the Wix integration, which syncs inventory, products and orders with the other channels.",
      "Worked with the team on Redis-based locking that fixed race conditions in stock updates.",
    ],
    techUsed: ["Django", "Python", "Redis", "Wix"],
    siteLink: "https://quicksync.pro",
  },
  {
    title: "Component Lens",
    context: "Open source · 2026",
    description:
      "A Chrome extension that shows which React component rendered the element under the pointer.",
    outcome:
      "Hover any element on a React page and it names the component behind it, with no setup in the app.",
    highlights: [
      "Reads the React fiber from the hovered DOM node and follows its owner chain, so it works on React 16 to 19 without React DevTools and names Next.js server components.",
      "Runs its script in the page's main world after a toolbar click, with only the activeTab and scripting permissions.",
      "Tested with Vitest against real React 16, 17, 18 and 19 and with Playwright in Chromium. Pushing a version tag runs the tests and publishes a GitHub release.",
    ],
    techUsed: [
      "TypeScript",
      "Chrome Extensions",
      "React",
      "Vite",
      "Vitest",
      "Playwright",
    ],
    siteLink: "https://github.com/wubeZ/component-lens/releases/latest",
    siteLabel: "Download",
    githubLink: "https://github.com/wubeZ/component-lens",
  },
  {
    title: "Food Truck Finder",
    context: "Personal project · 2024",
    description: "A web app for finding food trucks in San Francisco on a map.",
    outcome:
      "It finds the six nearest approved trucks from the city's permit data and shows their menus and where they park.",
    highlights: [
      "Finds them with a MongoDB geospatial query on a 2dsphere index.",
      "A Django command imports and cleans the city's food truck dataset, including opening hours and menus.",
      "Leaflet map with the visitor's location, and Pytest unit tests.",
    ],
    techUsed: ["Django", "Python", "MongoDB", "Leaflet", "Pytest", "Docker"],
    githubLink: "https://github.com/wubeZ/food_truck_finder",
    articleLink:
      "https://medium.com/@wubshet/exploring-san-franciscos-street-food-scene-with-food-truck-finder-2c2a6c05f954",
  },
  {
    title: "Create Express TypeScript Starter",
    context: "Open source",
    description: "An npm package that sets up an Express 5 API in TypeScript.",
    outcome: "Published on npm, with close to 900 downloads.",
    highlights: [
      "Sets up Mongoose, Pino, Vitest with SuperTest, ESLint, Prettier, Husky, tsx and GitHub Actions CI.",
    ],
    techUsed: ["TypeScript", "Node.js", "Express.js", "MongoDB", "Vitest"],
    siteLink:
      "https://www.npmjs.com/package/@easy-starters/create-express-ts-starter",
    siteLabel: "npm",
    githubLink: "https://github.com/wubeZ/create-express-ts-starter",
  },
];
