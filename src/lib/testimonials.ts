// Client reviews from Upwork. Upwork doesn't show client names, so each one
// is credited with the job it came from.
export interface Testimonial {
  quote: string;
  job: string;
  date: string;
}

// The short review shown in the hero. It comes from the longest engagement,
// whose end clients stay private, so it's credited to the kind of work.
export const featuredReview = {
  quote:
    "Awesome developer - knowledgeable, humble, always learning. Would love to collaborate again.",
  credit: "Fintech and real estate platforms, through an agency in Latvia",
  engagement: "16-month engagement, 2,500+ hours",
};

// Shown next to the hero quote. Every rated Upwork job so far is 5 stars.
export const UPWORK_RECORD = [
  "Top Rated Plus",
  "100% Job Success",
  "9 five-star reviews",
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Wubshet is highly skilled, reliable, and a pleasure to work with. He delivered excellent work, went above and beyond, and communicated exceptionally well.",
    job: "SvelteKit and Sanity CMS project",
    date: "Nov 2026",
  },
  {
    quote:
      "Quickly understood the project and delivered high-quality results ahead of time.",
    job: "Python engineering project",
    date: "Oct 2024",
  },
];
