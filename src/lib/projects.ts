import { Project } from "./types";

// The projects shown on the site, in display order. Screenshots live in
// public/projects/ and are cropped from the top on the cards, so the page
// header stays visible.
export const projects: Project[] = [
  {
    title: "QuickSync",
    description:
      "Multichannel inventory sync for online sellers. Sell an item on one shop and its stock updates on the others.",
    highlights: [
      "Built the Wix and WooCommerce integrations, which sync inventory, products and orders with the other channels.",
      "It connects 13 platforms, including Shopify, Amazon, Etsy and eBay, and more than 27,000 sellers use it.",
    ],
    featured: true,
    techUsed: ["Django", "Python", "WooCommerce", "Wix"],
    siteLink: "https://quicksync.pro",
    screenshot: {
      src: "/projects/quicksync.jpg",
      alt: "QuickSync home page: Sold on one shop. Synced to the rest.",
    },
  },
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
    screenshot: {
      src: "/projects/food-truck-finder.png",
      alt: "Food Truck Finder details page with a truck's menu and a map",
    },
  },
  {
    title: "Lab Connect",
    description:
      "A healthcare platform that connects doctors with diagnostic labs.",
    highlights: [
      "Doctors send lab test orders digitally to the lab each patient chooses.",
      "Runs as a standalone product or as one service inside a healthcare hub.",
    ],
    featured: true,
    techUsed: [
      "Vue.js",
      "Vuetify",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    // labconnect.care is offline, so there is no live site link.
    screenshot: {
      src: "/projects/lab-connect.png",
      alt: "Lab Connect home page with the Order test button",
    },
  },
  {
    title: "A2SV Community Portal",
    description: "The community site for A2SV members.",
    highlights: [
      "Members publish blog posts and share what they've learned.",
      "Data fetching and caching run through RTK Query.",
    ],
    featured: true,
    techUsed: ["Next.js", "Tailwind CSS", "Redux Toolkit", "RTK Query"],
    siteLink: "https://a2-sv-community-portal-7oq7.vercel.app/",
    githubLink: "https://github.com/wubeZ/A2SV-community-portal",
    screenshot: {
      src: "/projects/a2sv-community-portal.png",
      alt: "A2SV Community Portal home page",
    },
  },
  {
    title: "Create Express TypeScript Starter",
    description: "An npm package that sets up an Express API in TypeScript.",
    highlights: [
      "Published on npm, with close to 900 downloads.",
      "Sets up Mongoose, Pino, Jest with SuperTest, ESLint, Prettier, Husky and GitHub Actions CI.",
    ],
    featured: false,
    techUsed: ["TypeScript", "Node.js", "Express.js", "MongoDB", "Jest"],
    siteLink:
      "https://www.npmjs.com/package/@easy-starters/create-express-ts-starter",
    siteLabel: "npm",
    githubLink: "https://github.com/wubeZ/create-express-ts-starter",
  },
  {
    title: "Hack-A-Code",
    description:
      "An offline app for learning data structures and algorithms, for students without reliable internet.",
    highlights: [
      "Desktop app built with Electron.",
      "A local Express server and SQLite keep everything working offline.",
    ],
    featured: false,
    techUsed: ["Electron", "JavaScript", "Node.js", "Express.js", "SQLite"],
    githubLink: "https://github.com/wubeZ/Hack-A-Code",
  },
];
