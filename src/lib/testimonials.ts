// Client reviews from Upwork. Upwork doesn't show client names, so each one
// is credited with the job it came from.
export interface Testimonial {
  quote: string;
  job: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Wubshet is highly skilled, reliable, and a pleasure to work with. He delivered excellent work, went above and beyond, and communicated exceptionally well.",
    job: "SvelteKit and Sanity CMS project",
    date: "Nov 2026",
  },
  {
    quote:
      "The work was completed on time and met the agreed requirements. Communication was straightforward throughout the multiple projects Wubshet worked on.",
    job: "Long-term full-stack engagement",
    date: "2025 - 2026",
  },
  {
    quote:
      "Quickly understood the project and delivered high-quality results ahead of time.",
    job: "Python engineering project",
    date: "Oct 2024",
  },
];
