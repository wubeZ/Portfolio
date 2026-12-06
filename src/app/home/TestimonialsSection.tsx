import { SiUpwork } from "react-icons/si";
import { upwork } from "@/lib/socials";
import { testimonials } from "@/lib/testimonials";
import Section from "../components/Section";

// Placed right after Selected work, so the proof sits next to the projects
// instead of below the whole timeline.
const TestimonialsSection = () => {
  return (
    <Section
      id="reviews"
      title="What clients say"
      intro="Five-star reviews from Upwork. The fintech agency renewed my contract twice over 16 months."
    >
      <ul className="grid gap-10 md:grid-cols-2 md:gap-14">
        {testimonials.map((testimonial) => (
          <li key={`${testimonial.job}-${testimonial.date}`}>
            <figure>
              <blockquote className="text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                {testimonial.job} · {testimonial.date}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <a
        href={upwork.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 py-2.5 font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
      >
        <SiUpwork aria-hidden />
        All reviews on Upwork
      </a>
    </Section>
  );
};

export default TestimonialsSection;
