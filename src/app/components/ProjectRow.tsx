import Link from "next/link";
import { Project } from "@/lib/types";
import Highlights from "./Highlights";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

// One project as a two-column row on wider screens, like the Experience
// timeline: title, context and links on the left; what it is, what I built,
// any sub-projects and the tech on the right. Stacked on phones.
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
}: Project) {
  const href = siteLink || githubLink;

  return (
    <article className="grid gap-x-10 gap-y-4 py-8 md:grid-cols-[18rem_1fr]">
      <div>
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
        <p className="mt-1 text-sm text-muted">{context}</p>
        <ProjectLinks
          title={title}
          githubLink={githubLink}
          siteLink={siteLink}
          siteLabel={siteLabel}
          articleLink={articleLink}
          className="mt-3 flex-wrap gap-y-1"
        />
      </div>
      <div className="max-w-xl">
        <p className="leading-relaxed">{description}</p>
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
