// Client reviews from Upwork, newest first. Upwork doesn't show client names,
// so each one is credited with the kind of work. Longer reviews are shown as
// two sentences that run together in the original, word for word.
export interface Testimonial {
  quote: string;
  job: string;
  date: string;
}

// The short review shown in the hero: the first sentence of a review about
// delivery, word for word.
export const featuredReview = {
  quote:
    "He delivered excellent results ahead of schedule, with clean, well-structured code and great attention to detail.",
  credit: "SvelteKit frontend feature",
  engagement: "Upwork review, Apr 2025",
};

// The longest engagement, stated as facts at the top of the hero's proof.
export const LONGEST_ENGAGEMENT = {
  fact: "16 months and 2,500+ hours with one client, who renewed my contract twice.",
  credit: "A fintech agency in Latvia, across three platforms",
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
    job: "SvelteKit and Sanity CMS build",
    date: "Nov 2026",
  },
  {
    quote:
      "The work was completed on time and met the agreed requirements. Communication was straightforward throughout the multiple projects Wubshet worked on. Overall a reliable person - would work with again.",
    job: "Fintech and real estate platforms, through an agency in Latvia",
    date: "Jun 2026",
  },
  {
    quote:
      "Not only did Wubshet meet my expectations, he exceeded them! His attention to detail and problem-solving skills made the entire process smooth and stress-free.",
    job: "Full-stack build, SvelteKit and PostgreSQL",
    date: "Mar 2025",
  },
  {
    quote:
      "Excellent work! Quickly understood the project and delivered high-quality results ahead of time. Highly skilled, efficient, and a pleasure to work with. Will definitely hire again!",
    job: "Python backend work",
    date: "Oct 2024",
  },
];
