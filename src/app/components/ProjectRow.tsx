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
// Stacked on phones. The first project is the featured one.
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
  featured = false,
}: Project & { featured?: boolean }) {
  const href = siteLink || githubLink;

  return (
    <article className="grid gap-x-10 gap-y-4 py-8 md:grid-cols-[18rem_1fr]">
      <div>
        <h3
          className={`font-semibold leading-snug tracking-[-0.01em] ${
            featured ? "text-2xl" : "text-xl"
          }`}
        >
          {href ? (
            <Link
              href={href}
              target="_blank"
              className="decoration-line underline-offset-4 hover:underline"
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
            The clients stay private, so there&apos;s no public link.
          </p>
        )}
      </div>
      <div className="max-w-xl">
        <p className="leading-relaxed">{description}</p>
        {outcome && <p className="mt-3 leading-relaxed">{outcome}</p>}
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
        <details className="group mt-4">
          <summary className="-mx-1 inline-flex cursor-pointer list-none items-center gap-1.5 rounded px-1 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
            <FiChevronRight
              aria-hidden
              className="transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none"
            />
            How it&apos;s built
          </summary>
          <Highlights items={highlights} className="mt-2" />
        </details>
        <TechList items={techUsed} className="mt-3" />
      </div>
    </article>
  );
}
