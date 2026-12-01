import Link from "next/link";
import { yearsOfExperience } from "@/lib/experience";
import {
  BOOKING_URL,
  email,
  github,
  linkedin,
  RESUME_URL,
} from "@/lib/socials";
import { STACK_LAYERS } from "@/lib/stack";
import { techKey, techLabel } from "@/lib/tech";
import SocialLinks from "../components/SocialLinks";
import StackDiagram, { StackItem } from "../tech/StackDiagram";

const toItems = (names: string[]): StackItem[] =>
  names.map((name) => ({ key: techKey(name), label: techLabel(name) }));

const HomeSection = () => {
  // The page is regenerated every few days, so the year count stays current.
  const years = yearsOfExperience(new Date());

  const stats = [
    { value: `${years}+`, label: "years of experience" },
    { value: "100%", label: "Job Success on Upwork" },
    { value: "2,600+", label: "hours delivered on Upwork" },
  ];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="container-page grid items-center gap-16 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-16"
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
          I build products with SvelteKit on the front and FastAPI or Django
          behind it. Most recently, lending and investment platforms for fintech
          and real estate clients.
        </p>

        <dl className="mt-9 grid max-w-lg grid-cols-3 gap-x-6 border-t border-line pt-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-muted">
                {stat.label}
              </dt>
              <dd className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
          <div className="flex gap-3">
            <Link
              href={BOOKING_URL}
              target="_blank"
              className="rounded-md bg-accent px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink"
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

      <StackDiagram
        layers={STACK_LAYERS.map((layer) => ({
          name: layer.name,
          builds: layer.builds,
          items: toItems(layer.items),
        }))}
      />
    </section>
  );
};

export default HomeSection;
