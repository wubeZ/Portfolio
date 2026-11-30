import Link from "next/link";
import { experience, yearsOfExperience } from "@/lib/experience";
import { email, github, linkedin, RESUME_URL, twitter } from "@/lib/socials";
import { techKey, techLabel } from "@/lib/tech";
import { getProgLanguages, getProjects } from "@/sanity/sanity.query";
import SocialLinks from "../components/SocialLinks";
import StackDiagram, { StackItem } from "../tech/StackDiagram";

// The backend skill list in Sanity also holds tooling. These go in their own
// row so the Server slab lists only server frameworks.
const TOOL_KEYS = new Set([
  "postman",
  "docker",
  "github actions",
  "jest",
  "pytest",
]);

const toItems = (names: string[]): StackItem[] =>
  names.map((name) => ({ key: techKey(name), label: techLabel(name) }));

const HomeSection = async () => {
  const [skills, projects] = await Promise.all([
    getProgLanguages(),
    getProjects(),
  ]);
  const backend = toItems(skills.backend);
  const current = experience.find((job) => !job.endDate);
  // The page is regenerated every few days, so the year count stays current.
  const years = yearsOfExperience(new Date());

  const stats = [
    { value: `${years}+`, label: "years of experience" },
    { value: String(projects.length), label: "projects built" },
    { value: "100%", label: "Job Success on Upwork" },
  ];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="container-page grid items-center gap-16 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-12"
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
        <p className="mt-8 text-xl font-medium sm:text-2xl">
          Full-stack developer based in Ethiopia
        </p>
        <p className="mt-3 max-w-[46ch] text-lg leading-relaxed text-muted">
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
              href="#projects"
              className="rounded-md bg-accent px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink"
            >
              View projects
            </Link>
            <Link
              href={RESUME_URL}
              target="_blank"
              className="rounded-md border border-line px-5 py-3 font-semibold transition-colors hover:border-ink"
            >
              Resume
            </Link>
          </div>
          <SocialLinks socials={[email, linkedin, github, twitter]} />
        </div>
      </div>

      <StackDiagram
        layers={[
          {
            name: "Interface",
            items: toItems([...skills.frontend, "Svelte", "SvelteKit"]),
          },
          {
            name: "Server",
            items: backend.filter((item) => !TOOL_KEYS.has(item.key)),
          },
          { name: "Data", items: toItems(skills.database) },
        ]}
        extras={[
          { name: "Languages", items: toItems(skills.programmingLanguages) },
          {
            name: "Tools",
            items: backend.filter((item) => TOOL_KEYS.has(item.key)),
          },
        ]}
      />
    </section>
  );
};

export default HomeSection;
