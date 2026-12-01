import Section from "../components/Section";
import Highlights from "../components/Highlights";
import TechList from "../components/TechList";
import RoleItem from "../tech/RoleItem";
import {
  experience,
  Experience,
  formatDuration,
  formatMonth,
} from "@/lib/experience";

const COMPACT_BEFORE = "2024-01";

// Sits beside the role title rather than inside it, so the heading's text is
// just the role. py-1.5 gives the link a 24px tap target.
const BADGE =
  "inline-block rounded-full border border-accent/40 px-2 py-1.5 font-mono text-xs leading-none font-medium text-accent";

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
      intro="Where I've worked since 2022, on teams and as a freelancer."
    >
      <ol className="max-w-3xl">
        {experience.map((job) => {
          const current = !job.endDate;
          // Roles that ended before 2024 show without bullets, to keep the focus on recent work.
          const compact = Boolean(job.endDate && job.endDate < COMPACT_BEFORE);
          return (
            <RoleItem
              key={`${job.company}-${job.startDate}`}
              techUsed={job.techUsed}
              className="grid sm:grid-cols-[9.5rem_1fr] sm:gap-8"
            >
              <div className="hidden pt-0.5 text-right sm:block">
                <Dates job={job} now={now} />
              </div>

              <div
                className={`relative border-l border-line pl-7 sm:pl-9 [li:last-child_&]:border-transparent [li:last-child_&]:pb-0 ${compact ? "pb-9" : "pb-12"}`}
              >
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

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h3 className="text-lg font-semibold leading-snug">
                    {job.role}
                  </h3>
                  {job.badge &&
                    (job.badgeLink ? (
                      <a
                        href={job.badgeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${BADGE} transition-colors hover:border-accent`}
                      >
                        {job.badge}
                      </a>
                    ) : (
                      <span className={BADGE}>{job.badge}</span>
                    ))}
                </div>
                <p className="mt-1 text-sm text-muted">
                  <span className="font-medium text-ink">{job.company}</span>
                  {job.employmentType && ` · ${job.employmentType}`}
                  {` · ${job.location}`}
                </p>

                {job.summary && (
                  <p className="mt-4 leading-relaxed text-muted">
                    {job.summary}
                  </p>
                )}
                {!compact && (
                  <Highlights
                    items={job.highlights}
                    className="mt-3 max-w-[65ch]"
                  />
                )}
                {job.engagements && (
                  <ul className="mt-5 space-y-4">
                    {job.engagements.map((engagement) => (
                      <li
                        key={engagement.client}
                        className="rounded-lg border border-line p-4"
                      >
                        <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <span className="font-medium">
                            {engagement.client}
                          </span>
                          {engagement.startDate && (
                            <span className="font-mono text-[0.8125rem] text-muted">
                              {formatMonth(engagement.startDate)} -{" "}
                              {engagement.endDate
                                ? formatMonth(engagement.endDate)
                                : "Present"}
                            </span>
                          )}
                        </p>
                        <p className="mt-1.5 leading-relaxed text-muted">
                          {engagement.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}

                <TechList items={job.techUsed} className="mt-4" />
              </div>
            </RoleItem>
          );
        })}
      </ol>
    </Section>
  );
}
