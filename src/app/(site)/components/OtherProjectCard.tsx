import Link from "next/link";
import { ShowcaseProject } from "@/lib/projects";
import Highlights from "./Highlights";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

const OtherProjectCard = ({
  title,
  description,
  highlights,
  siteLink,
  articleLink,
  siteLabel,
  githubLink,
  techUsed,
}: ShowcaseProject) => {
  const href = siteLink || githubLink;

  return (
    <article className="relative flex w-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-muted/60">
      <h3 className="text-lg font-semibold">
        {href ? (
          // The ::after overlay makes the whole card clickable without nesting links.
          <Link
            href={href}
            target="_blank"
            className="after:absolute after:inset-0"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="mt-3 leading-relaxed">{description}</p>
      <Highlights items={highlights} className="mt-3 text-[0.9375rem]" />
      <div className="mt-auto pt-6">
        <TechList items={techUsed} />
        <ProjectLinks
          title={title}
          githubLink={githubLink}
          siteLink={siteLink}
          articleLink={articleLink}
          siteLabel={siteLabel}
          className="relative z-10 mt-5 w-fit"
        />
      </div>
    </article>
  );
};

export default OtherProjectCard;
