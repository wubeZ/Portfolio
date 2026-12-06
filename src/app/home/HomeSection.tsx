import Link from "next/link";
import {
  BOOKING_URL,
  email,
  github,
  linkedin,
  RESUME_URL,
} from "@/lib/socials";
import { techKey, techLabel } from "@/lib/tech";
import SocialLinks from "../components/SocialLinks";
import { StackItem } from "../tech/StackDiagram";
import HeroProof from "./HeroProof";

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
        <h1 className="text-[clamp(2.5rem,5.5vw,3.5rem)] font-bold leading-[0.95] tracking-[-0.03em]">
          Wubshet
          <br />
          Zeleke
        </h1>
        <p className="mt-7 max-w-[30ch] text-balance text-2xl font-semibold leading-tight tracking-[-0.015em] sm:text-[2rem]">
          Full-stack engineer for SaaS founders and growing businesses
        </p>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
          I build products in SvelteKit and TypeScript on PostgreSQL, with
          Node.js or Django on the server. Recent work includes lending and
          investment platforms for fintech and real estate clients.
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
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-6">
          <div className="flex gap-3">
            <Link
              href={BOOKING_URL}
              target="_blank"
              className="rounded-md bg-ink px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink/85"
            >
              Book a call
            </Link>
            {/* A plain link, since the résumé is a file rather than a page. */}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-line px-5 py-3 font-semibold transition-colors hover:border-ink"
            >
              Resume
            </a>
          </div>
          <SocialLinks socials={[email, linkedin, github]} />
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
