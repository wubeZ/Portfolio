import { SiUpwork } from "react-icons/si";
import { upwork } from "@/lib/socials";
import {
  featuredReview,
  LONGEST_ENGAGEMENT,
  UPWORK_RECORD,
} from "@/lib/testimonials";

// The proof a founder looks for before booking a call: the longest
// engagement as facts, a client's words, and the Upwork record behind them.
export default function HeroProof() {
  return (
    <div className="min-w-0">
      <p className="text-balance text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] sm:text-[1.625rem]">
        {LONGEST_ENGAGEMENT.fact}
      </p>
      <p className="mt-3 text-sm leading-snug text-muted">
        {LONGEST_ENGAGEMENT.credit}
      </p>

      <figure className="mt-7 border-t border-line pt-6">
        <blockquote className="-indent-[0.4em] text-lg leading-relaxed">
          &quot;{featuredReview.quote}&quot;
        </blockquote>
        <figcaption className="mt-3 text-sm leading-snug text-muted">
          {featuredReview.credit} · {featuredReview.engagement}
        </figcaption>
      </figure>

      <a
        href={upwork.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-6 flex items-start gap-3 text-sm"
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
