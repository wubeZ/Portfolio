import Image from "next/image";
import Link from "next/link";
import { ShowcaseProject } from "@/lib/projects";
import Highlights from "./Highlights";
import ProjectLinks from "./ProjectLinks";
import TechList from "./TechList";

interface Props extends ShowcaseProject {
  index: number;
}

// The screenshot frame. Screenshots are cropped from the top, so the page
// header stays in view.
const FRAME =
  "relative block aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface";

// Featured project: screenshot beside the text, alternating sides on desktop.
// On mobile the screenshot sits above the text.
const ProjectCard = ({
  index,
  title,
  description,
  highlights,
  techUsed,
  githubLink,
  siteLink,
  articleLink,
  siteLabel,
  backgroundImage,
}: Props) => {
  const href = siteLink || githubLink;
  const imageFirst = index % 2 === 0;

  const image = backgroundImage?.image && (
    <Image
      src={backgroundImage.image}
      alt={backgroundImage.alt || ""}
      fill
      sizes="(min-width: 768px) 560px, 100vw"
      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
    />
  );

  return (
    <article className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
      {backgroundImage?.image && (
        <div className={imageFirst ? "" : "md:order-last"}>
          {href ? (
            <Link
              href={href}
              target="_blank"
              tabIndex={-1}
              aria-hidden
              className={`group ${FRAME}`}
            >
              {image}
            </Link>
          ) : (
            <div className={FRAME}>{image}</div>
          )}
        </div>
      )}

      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.01em] sm:text-[1.75rem]">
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
        <p className="mt-4 max-w-[48ch] text-lg leading-relaxed">
          {description}
        </p>
        <Highlights items={highlights} className="mt-4 max-w-[48ch]" />
        <TechList items={techUsed} className="mt-5" />
        <ProjectLinks
          title={title}
          githubLink={githubLink}
          siteLink={siteLink}
          articleLink={articleLink}
          siteLabel={siteLabel}
          className="mt-6"
        />
      </div>
    </article>
  );
};

export default ProjectCard;
