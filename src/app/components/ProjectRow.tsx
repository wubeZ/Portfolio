import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { Project } from "@/lib/types";
import Highlights from "./Highlights";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

// One project as a two-column row on wider screens, like the Experience
// timeline: title, context and links on the left; what it is, the result in
// plain words, any sub-projects and the tech on the right. The technical
// details sit behind "How it's built", so the list stays short to scan.
// Stacked on phones. "featured" gets more room; "compact" rows (the smaller
// projects) keep their tech list inside "How it's built".
export default function ProjectRow({
  title,
  context,
  description,
  highlights,
  parts,
  techUsed,
  githubLink,
  siteLink,
  siteLabel,
  articleLink,
  outcome,
  tier = "main",
}: Project & { tier?: "featured" | "main" | "compact" }) {
  const href = siteLink || githubLink;
  const compact = tier === "compact";
  const tech = <TechList items={techUsed} className="mt-3" />;

  return (
    <article
      className={`grid gap-x-10 gap-y-4 md:grid-cols-[18rem_1fr] ${
        tier === "featured" ? "py-10" : compact ? "py-6" : "py-8"
      }`}
    >
      <div>
        <h3
          className={`font-semibold leading-snug tracking-[-0.01em] ${
            tier === "featured" ? "text-2xl" : compact ? "text-lg" : "text-xl"
          }`}
        >
          {href ? (
            <Link
              href={href}
              target="_blank"
              className="hit-area decoration-line underline-offset-4 hover:underline"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="mt-1 text-sm text-muted">{context}</p>
        {href || articleLink ? (
          <ProjectLinks
            title={title}
            githubLink={githubLink}
            siteLink={siteLink}
            siteLabel={siteLabel}
            articleLink={articleLink}
            className="mt-3 flex-wrap gap-y-1"
          />
        ) : (
          <p className="mt-3 text-sm text-muted">
            Private client work, so there&apos;s no public link.
          </p>
        )}
      </div>
      <div className="max-w-xl">
        {/* The result is the part a founder reads for, so it carries the ink;
            what the project is stays muted. */}
        <p className="leading-relaxed text-muted">{description}</p>
        {outcome && (
          <p className="mt-2 font-medium leading-relaxed">{outcome}</p>
        )}
        {parts && (
          <ul className="mt-4 space-y-2 border-l border-line pl-4 leading-relaxed">
            {parts.map((part) => (
              <li key={part.name}>
                <span className="font-medium">{part.name}</span>
                <span className="text-muted"> · {part.description}</span>
              </li>
            ))}
          </ul>
        )}
        <details className="disclosure group mt-4">
          <summary className="hit-area -mx-1 inline-flex cursor-pointer list-none items-center gap-1.5 rounded px-1 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
            <FiChevronRight
              aria-hidden
              className="transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none"
            />
            How it&apos;s built
          </summary>
          <Highlights items={highlights} className="mt-2" />
          {compact && tech}
        </details>
        {!compact && tech}
      </div>
    </article>
  );
}
