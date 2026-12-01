# Wubshet Zeleke portfolio

Source for [wubshetzeleke.vercel.app](https://wubshetzeleke.vercel.app). It's a single-page Next.js site. Project links and screenshots come from Sanity, and the rest of the content is in code.

## Stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS 4
- Sanity 6, with the Studio embedded at `/studio`

Sanity 6 needs Node.js 22.12 or newer. Set the Vercel project's Node.js version to 22.x or later.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The Sanity project ID and dataset live in `src/sanity/sanity.client.ts` and `sanity.config.ts`. Content reads are public, so the page renders without credentials.

## Editing content

Some content is in code and some is in Sanity.

| What | Where |
|---|---|
| Work history (Experience section) | `src/lib/experience.ts`. Dates use `YYYY-MM`. A role with no `endDate` shows as current. |
| Which projects show, their order, summary and bullets | `src/lib/projects.ts`. A Sanity project not listed there doesn't show. Projects that aren't in Sanity, such as Food Truck Finder, are defined there too, with screenshots in `public/projects/`. |
| Hero stack and share image | `src/lib/stack.ts` |
| Client reviews | `src/lib/testimonials.ts` |
| Project links, screenshots and tech lists | Sanity, `projects` documents |
| Resume, booking and social links | `src/lib/socials.tsx` |

For Sanity, go to `/studio` and sign in with the account that owns project `vuhehstv`. The `progLanguages` document type is still in the Studio but the site no longer reads it.

The site caches Sanity responses for 72 hours, so edits can take up to 72 hours to appear. Redeploy on Vercel to show them sooner.

## Project layout

```
src/app/(site)/               Public site, with its own root layout
src/app/(site)/page.tsx       Page that stacks the sections
src/app/(site)/home/          Home, About, Experience, Projects and Contact sections
src/app/(site)/components/    Navbar, Footer and project cards
src/app/(studio)/studio/      Embedded Sanity Studio, with its own root layout
src/sanity/                   Sanity client and GROQ queries
src/schemas/                  Sanity document schemas
src/lib/                      Shared types and helpers, plus site content: work history,
                              curated projects, hero stack and links
assets/fonts/                 Font files for the generated share image, with their licenses
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
