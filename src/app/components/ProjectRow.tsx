import Link from "next/link";
import { Project } from "@/lib/types";
import Highlights from "./Highlights";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

// One project as a text row: the title with its links beside it, what it is,
// what I built, any sub-projects, and the tech. No screenshots: the write-up
// is the evidence, and client work under NDA fits the same shape.
export default function ProjectRow({
  title,
  description,
  highlights,
  parts,
  techUsed,
  githubLink,
  siteLink,
  siteLabel,
  articleLink,
}: Project) {
  const href = siteLink || githubLink;

  return (
    <article className="py-7">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em]">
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
        <ProjectLinks
          title={title}
          githubLink={githubLink}
          siteLink={siteLink}
          siteLabel={siteLabel}
          articleLink={articleLink}
        />
      </div>
      <div className="max-w-xl">
        <p className="mt-2 leading-relaxed">{description}</p>
        <Highlights items={highlights} className="mt-3" />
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
        <TechList items={techUsed} className="mt-4" />
      </div>
    </article>
  );
}
