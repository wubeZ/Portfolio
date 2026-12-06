import { SiUpwork } from "react-icons/si";
import { upwork } from "@/lib/socials";
import { featuredReview, UPWORK_RECORD } from "@/lib/testimonials";

// A client's words and the Upwork record behind them: the proof a founder
// looks for before booking a call.
export default function HeroProof() {
  return (
    <div className="min-w-0">
      <figure>
        <blockquote className="text-balance text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] sm:text-[1.625rem]">
          &quot;{featuredReview.quote}&quot;
        </blockquote>
        <figcaption className="mt-4 text-sm leading-snug text-muted">
          {featuredReview.credit}
          <span className="block">{featuredReview.engagement}</span>
        </figcaption>
      </figure>
      <a
        href={upwork.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-7 flex items-start gap-3 border-t border-line pt-5 text-sm"
      >
        <SiUpwork aria-hidden className="mt-0.5 shrink-0 text-base" />
        <span className="leading-snug">
          <span className="font-semibold">{UPWORK_RECORD.join(" · ")}</span>
          <span className="block text-muted underline decoration-line underline-offset-4 transition-colors group-hover:text-ink group-hover:decoration-ink">
            See my Upwork profile
          </span>
        </span>
      </a>
    </div>
  );
}
