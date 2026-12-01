# Wubshet Zeleke portfolio

Source for [wubshetzeleke.vercel.app](https://wubshetzeleke.vercel.app). It's a single-page Next.js site with all content in code. There is no CMS, database or environment variable to set up.

## Stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS 4

Next.js 16 needs Node.js 20.9 or newer.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

Edit the file, commit, and Vercel deploys the change.

| What                                              | Where                                                                                    |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Projects: order, summary, bullets, links and tech | `src/lib/projects.ts`                                                                    |
| Work history (Experience section)                 | `src/lib/experience.ts`. Dates use `YYYY-MM`. A role with no `endDate` shows as current. |
| Client reviews                                    | `src/lib/testimonials.ts`                                                                |
| Hero stack and share image                        | `src/lib/stack.ts`                                                                       |
| Resume, booking and social links                  | `src/lib/socials.tsx`                                                                    |
| The résumé PDF                                    | `public/resume.pdf`. Replace the file to update it.                                      |

## Project layout

```
src/app/page.tsx              Page that stacks the sections
src/app/layout.tsx            Root layout: fonts, metadata, theme script, navbar, footer
src/app/not-found.tsx         404 page
src/app/opengraph-image.tsx   Generated link preview image
src/app/robots.ts, sitemap.ts  robots.txt and sitemap.xml
src/app/icon.png, apple-icon.png, favicon.ico  Site icons
src/app/home/                 Hero, Selected work, reviews, Experience, About and Contact
src/app/components/           Navbar, footer, project cards and the Cmd+K command menu
src/app/tech/                 Technology filter shared by the hero, roles and projects
src/app/theme/                Light and dark theme
src/lib/                      Site content plus shared types and helpers
assets/fonts/                 Font files for the share image, with their licenses
```

## Scripts

| Command                | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the dev server                         |
| `npm run build`        | Production build                             |
| `npm run start`        | Serve the production build                   |
| `npm run lint`         | Run ESLint                                   |
| `npm run typecheck`    | Run the TypeScript compiler without emitting |
| `npm run format`       | Format every file with Prettier              |
| `npm run format:check` | Check formatting without changing files      |

The CI workflow in `.github/workflows/ci.yml` runs the format check, typecheck, lint and build on every pull request and on pushes to `main`.
