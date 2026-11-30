# Wubshet Zeleke portfolio

Source for [wubshetzeleke.vercel.app](https://wubshetzeleke.vercel.app). It's a single-page Next.js site. Projects and skills come from Sanity, and a contact form sends email through Gmail.

## Stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS 4
- Sanity 6, with the Studio embedded at `/studio`
- Nodemailer for the contact form

Sanity 6 needs Node.js 22.12 or newer. Set the Vercel project's Node.js version to 22.x or later.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The Sanity project ID and dataset live in `src/sanity/sanity.client.ts` and `sanity.config.ts`. Content reads are public, so the page renders without credentials.

The contact form needs these variables in `.env.local`:

| Variable | Value |
|---|---|
| `EMAIL` | The Gmail address that sends the message |
| `PASSWORD` | A [Gmail app password](https://support.google.com/accounts/answer/185833) for that address |

Without them, the form returns an error and the rest of the site still works.

## Editing content

Work history for the Experience section is in `src/lib/experience.ts`, not Sanity. Edit that file and redeploy. Dates use `YYYY-MM`, and a role with no `endDate` shows as current.


Go to `/studio` and sign in with the Sanity account that owns project `vuhehstv`. There are two document types:

- `projects`: title, description, links, tech list, background image, and a `featured` flag. Featured projects show as large cards and the rest show under "Other Noteworthy Projects".
- `progLanguages`: the skill lists shown in the hero stack and the share image. Only the first document is used.

The site caches Sanity responses for 72 hours, so edits can take up to 72 hours to appear. Redeploy on Vercel to show them sooner.

## Project layout

```
src/app/(site)/               Public site, with its own root layout
src/app/(site)/page.tsx       Page that stacks the sections
src/app/(site)/home/          Home, About, Experience, Projects and Contact sections
src/app/(site)/components/    Navbar, Footer and project cards
src/app/(studio)/studio/      Embedded Sanity Studio, with its own root layout
src/app/api/emailSubmit/      POST endpoint for the contact form
src/sanity/                   Sanity client and GROQ queries
src/schemas/                  Sanity document schemas
src/lib/                      Shared types, social links, tech name helpers, and work
                              history (experience.ts)
assets/fonts/                 Font files for the generated share image, with their licenses
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
