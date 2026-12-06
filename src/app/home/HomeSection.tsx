import Image from "next/image";
import { BOOKING_URL, RESUME_URL } from "@/lib/socials";
import { techKey, techLabel } from "@/lib/tech";
import { StackItem } from "../tech/StackDiagram";
import HeroProof from "./HeroProof";
import portrait from "./portrait.jpg";

export const toItems = (names: string[]): StackItem[] =>
  names.map((name) => ({ key: techKey(name), label: techLabel(name) }));

// Who I am and who I work for on the left, a client's words on the right.
// On phones the review comes before the buttons, so it's read before the ask.
const HomeSection = () => {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="container-page grid gap-x-16 gap-y-10 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_minmax(0,26rem)] lg:grid-rows-[auto_auto]"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-5 sm:gap-6">
          {/* The name sits right beside it, so the photo needs no alt text. */}
          <Image
            src={portrait}
            alt=""
            loading="eager"
            sizes="(min-width: 640px) 6rem, 5rem"
            className="size-20 shrink-0 rounded-full border border-line object-cover sm:size-24"
          />
          <h1 className="text-[clamp(2.5rem,5.5vw,3.5rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            Wubshet
            <br />
            Zeleke
          </h1>
        </div>
        <p className="mt-7 max-w-[30ch] text-balance text-2xl font-semibold leading-tight tracking-[-0.015em] sm:text-[2rem]">
          Full-stack engineer for SaaS founders and growing businesses
        </p>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
          I build new products, take over existing apps, and join small teams
          for the long term.
        </p>
      </div>

      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <HeroProof />
      </div>

      <div>
        {/* Green marks a current state, as elsewhere on the page. */}
        <p className="flex items-center gap-2 text-sm text-muted">
          <span
            aria-hidden
            className="size-2 rounded-full bg-accent ring-4 ring-accent/20"
          />
          Taking on new work · 30+ hours a week
        </p>
        {/* Two actions only. Email, LinkedIn and GitHub are in Contact and
            the footer. */}
        <div className="mt-5 flex gap-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-ink px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink/85"
          >
            Book a call
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-line px-5 py-3 font-semibold transition-colors hover:border-ink"
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
