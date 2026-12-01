import Link from "next/link";
import { experience, yearsOfExperience } from "@/lib/experience";
import {
  BOOKING_URL,
  email,
  github,
  linkedin,
  RESUME_URL,
} from "@/lib/socials";
import { STACK_LANGUAGES, STACK_LAYERS } from "@/lib/stack";
import { techKey, techLabel } from "@/lib/tech";
import SocialLinks from "../components/SocialLinks";
import StackDiagram, { StackItem } from "../tech/StackDiagram";

const toItems = (names: string[]): StackItem[] =>
  names.map((name) => ({ key: techKey(name), label: techLabel(name) }));

const HomeSection = () => {
  const current = experience.find((job) => !job.endDate);
  // The page is regenerated every few days, so the year count stays current.
  const years = yearsOfExperience(new Date());

  const stats = [
    { value: `${years}+`, label: "years of experience" },
    { value: "100%", label: "Job Success on Upwork" },
    { value: "60+", label: "students trained at A2SV" },
  ];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="container-page grid items-center gap-16 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-16"
    >
      <div>
        {current && (
          <Link
            href="#experience"
            className="group mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full border border-line py-1 pl-2.5 pr-3.5 text-sm text-muted transition-colors hover:border-accent"
          >
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              Now
            </span>
            <span className="truncate transition-colors group-hover:text-ink">
              {current.role}, {current.company}
            </span>
          </Link>
        )}

        <h1 className="text-[clamp(3.25rem,9vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.035em]">
          Wubshet
          <br />
          Zeleke
        </h1>
        <p className="mt-8 max-w-[36ch] text-xl font-medium leading-snug sm:text-2xl sm:leading-snug">
          Full-stack engineer working remotely with teams in Europe and the
          Middle East
        </p>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
          I build web apps and APIs with SvelteKit, Next.js, FastAPI and Django.
          Most recently, lending and investment platforms for fintech and real
          estate clients.
        </p>

        <dl className="mt-9 grid max-w-md grid-cols-3 gap-x-6 border-t border-line pt-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-muted">
                {stat.label}
              </dt>
              <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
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
            <Link
              href={RESUME_URL}
              target="_blank"
              className="rounded-md border border-line px-5 py-3 font-semibold transition-colors hover:border-ink"
            >
              Resume
            </Link>
          </div>
          <SocialLinks socials={[email, linkedin, github]} />
        </div>
      </div>

      <StackDiagram
        layers={STACK_LAYERS.map((layer) => ({
          name: layer.name,
          items: toItems(layer.items),
        }))}
        extras={[{ name: "Languages", items: toItems(STACK_LANGUAGES) }]}
      />
    </section>
  );
};

export default HomeSection;
