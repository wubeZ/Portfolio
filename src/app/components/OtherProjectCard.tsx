import Link from "next/link";
import { Project } from "@/lib/types";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

// A smaller project as one compact row: title and summary, short notes, tech
// and links. No card or screenshot, so the featured projects lead.
const OtherProjectCard = ({
  title,
  description,
  highlights,
  siteLink,
  articleLink,
  siteLabel,
  githubLink,
  techUsed,
}: Project) => {
  const href = siteLink || githubLink;

  return (
    <article className="grid gap-x-10 gap-y-4 py-6 sm:grid-cols-[1fr_auto]">
      <div className="max-w-[60ch]">
        <h3 className="font-semibold">
          {href ? (
            <Link
              href={href}
              target="_blank"
              className="-my-0.5 inline-block py-0.5 transition-colors hover:text-accent"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="mt-1 leading-relaxed">{description}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {highlights.join(" ")}
        </p>
        <TechList items={techUsed} className="mt-3" />
      </div>
      <ProjectLinks
        title={title}
        githubLink={githubLink}
        siteLink={siteLink}
        articleLink={articleLink}
        siteLabel={siteLabel}
        className="sm:self-start sm:pt-0.5"
      />
    </article>
  );
};

export default OtherProjectCard;
