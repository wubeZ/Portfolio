import Link from "next/link";
import { Project } from "@/lib/types";
import Highlights from "./Highlights";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

// One project as a text row: what it is, what I built, the tech, and links
// beside the title. No screenshots: the write-up is the evidence, and client
// work under NDA fits the same shape.
export default function ProjectRow({
  title,
  description,
  highlights,
  techUsed,
  githubLink,
  siteLink,
  siteLabel,
  articleLink,
}: Project) {
  const href = siteLink || githubLink;

  return (
    <article className="grid gap-x-10 gap-y-3 py-8 sm:grid-cols-[1fr_auto]">
      <div className="max-w-[62ch]">
        <h3 className="text-lg font-semibold leading-snug">
          {href ? (
            <Link
              href={href}
              target="_blank"
              className="transition-colors hover:text-accent"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="mt-1.5 leading-relaxed">{description}</p>
        <Highlights items={highlights} className="mt-3" />
        <TechList items={techUsed} className="mt-4" />
      </div>
      <ProjectLinks
        title={title}
        githubLink={githubLink}
        siteLink={siteLink}
        siteLabel={siteLabel}
        articleLink={articleLink}
        className="sm:self-start sm:pt-1"
      />
    </article>
  );
}
