import Section from "../components/Section";
import TechList from "../components/TechList";
import ExperienceStatus from "../tech/ExperienceStatus";
import RoleItem from "../tech/RoleItem";
import {
  experience,
  Experience,
  formatDuration,
  formatMonth,
} from "@/lib/experience";

function Dates({ job, now }: { job: Experience; now: Date }) {
  return (
    <p className="font-mono text-[0.8125rem] leading-6 text-muted">
      <span className={job.endDate ? undefined : "text-accent"}>
        {formatMonth(job.startDate)} -{" "}
        {job.endDate ? formatMonth(job.endDate) : "Present"}
      </span>
      <span className="sm:block">
        <span aria-hidden className="sm:hidden">
          {" · "}
        </span>
        {formatDuration(job, now)}
      </span>
    </p>
  );
}

// Roles newest first, on a vertical line. The dates sit in a left column on
// wider screens and above each role on phones. A current role has a filled dot.
export default function ExperienceSection() {
  // The page is regenerated every few days, so a current role's length stays close.
  const now = new Date();

  return (
    <Section
      id="experience"
      title="Experience"
      intro="Where I've worked since 2022, as an employee and as a freelancer."
    >
      <ExperienceStatus total={experience.length} />
      <ol className="max-w-3xl">
        {experience.map((job) => {
          const current = !job.endDate;
          return (
            <RoleItem
              key={`${job.company}-${job.startDate}`}
              techUsed={job.techUsed}
              className="grid sm:grid-cols-[9.5rem_1fr] sm:gap-8"
            >
              <div className="hidden pt-0.5 text-right sm:block">
                <Dates job={job} now={now} />
              </div>

              <div className="relative border-l border-line pb-12 pl-7 sm:pl-9 [li:last-child_&]:border-transparent [li:last-child_&]:pb-0">
                <span
                  aria-hidden
                  className={`absolute -left-[6px] top-[7px] size-[11px] rounded-full border-2 ${
                    current
                      ? "border-accent bg-accent ring-4 ring-accent/20"
                      : "border-line bg-canvas"
                  }`}
                />
                <div className="mb-2 sm:hidden">
                  <Dates job={job} now={now} />
                </div>

                <h3 className="text-lg font-semibold leading-snug">
                  {job.role}
                  {job.badge && (
                    <span className="ml-2.5 inline-block translate-y-[-2px] rounded-full border border-accent/40 px-2 py-px align-middle font-mono text-[0.6875rem] font-medium text-accent">
                      {job.badge}
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-[0.9375rem] text-muted">
                  <span className="font-medium text-ink">{job.company}</span>
                  {job.employmentType && ` · ${job.employmentType}`}
                  {` · ${job.location}`}
                </p>

                {job.summary && (
                  <p className="mt-4 leading-relaxed text-muted">
                    {job.summary}
                  </p>
                )}
                <ul className="mt-3 space-y-1.5 leading-relaxed text-muted">
                  {job.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-muted"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <TechList items={job.techUsed} className="mt-4" />
              </div>
            </RoleItem>
          );
        })}
      </ol>
    </Section>
  );
}
