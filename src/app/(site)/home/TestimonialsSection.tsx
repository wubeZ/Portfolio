import { testimonials } from "@/lib/testimonials";
import Section from "../components/Section";

// Placed right after Selected work, so the proof sits next to the projects
// instead of below the whole timeline.
const TestimonialsSection = () => {
  return (
    <Section
      id="reviews"
      title="What clients say"
      intro="From 5-star reviews on Upwork, where I'm Top Rated Plus."
    >
      <ul className="grid gap-10 md:grid-cols-2 md:gap-12">
        {testimonials.map((testimonial) => (
          <li key={testimonial.job}>
            <figure>
              <blockquote className="text-xl leading-relaxed tracking-[-0.01em] sm:text-2xl sm:leading-snug">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                {testimonial.job} · {testimonial.date}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default TestimonialsSection;
