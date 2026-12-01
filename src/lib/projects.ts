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
    title: "QuickSync",
    context: "Product at The Quick Company · 2024",
    description:
      "Multichannel inventory sync for online sellers. Sell an item on one shop and its stock updates on the others.",
    highlights: [
      "Built the Wix and WooCommerce integrations, which sync inventory, products and orders with the other channels.",
      "Worked with the team on Redis-based locking that fixed race conditions in stock updates.",
      "It connects 13 platforms, including Shopify, Amazon, Etsy and eBay, and more than 27,000 sellers use it.",
    ],
    techUsed: ["Django", "Python", "Redis", "WooCommerce", "Wix"],
    siteLink: "https://quicksync.pro",
  },
  {
    title: "Food Truck Finder",
    context: "Personal project · 2024",
    description: "A web app for finding food trucks in San Francisco on a map.",
    highlights: [
      "Finds the six nearest approved trucks with a MongoDB geospatial query.",
      "A Django command imports and cleans the city's food truck dataset, including opening hours and menus.",
      "Leaflet map with the visitor's location, and Pytest unit tests.",
    ],
    techUsed: ["Django", "Python", "MongoDB", "Leaflet", "Pytest"],
    githubLink: "https://github.com/wubeZ/food_truck_finder",
    articleLink:
      "https://medium.com/@wubshet/exploring-san-franciscos-street-food-scene-with-food-truck-finder-2c2a6c05f954",
  },
  {
    title: "Lab Connect",
    context: "Built at Eskalate · 2022",
    description:
      "A healthcare platform that connects doctors with diagnostic labs.",
    highlights: [
      "Doctors send lab test orders digitally to the lab each patient chooses.",
      "Runs as a standalone product or as one service inside a healthcare hub.",
    ],
    techUsed: [
      "Vue.js",
      "Vuetify",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    // labconnect.care is offline, so there is no live site link.
  },
  {
    title: "A2SV Community Portal",
    context: "Community project · 2023",
    description: "The community site for A2SV members.",
    highlights: [
      "Members publish blog posts and share what they've learned.",
      "Data fetching and caching run through RTK Query.",
    ],
    techUsed: ["Next.js", "Tailwind CSS", "Redux Toolkit", "RTK Query"],
    siteLink: "https://a2-sv-community-portal-7oq7.vercel.app/",
    githubLink: "https://github.com/wubeZ/A2SV-community-portal",
  },
  {
    title: "Create Express TypeScript Starter",
    context: "Open source",
    description: "An npm package that sets up an Express API in TypeScript.",
    highlights: [
      "Published on npm, with close to 900 downloads.",
      "Sets up Mongoose, Pino, Jest with SuperTest, ESLint, Prettier, Husky and GitHub Actions CI.",
    ],
    techUsed: ["TypeScript", "Node.js", "Express.js", "MongoDB", "Jest"],
    siteLink:
      "https://www.npmjs.com/package/@easy-starters/create-express-ts-starter",
    siteLabel: "npm",
    githubLink: "https://github.com/wubeZ/create-express-ts-starter",
  },
];
