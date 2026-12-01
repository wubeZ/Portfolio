import Link from "next/link";
import { FiBookOpen, FiExternalLink, FiGithub } from "react-icons/fi";

interface Props {
  title: string;
  githubLink?: string;
  siteLink?: string;
  // Shown instead of "Live site", for example "npm".
  siteLabel?: string;
  // A write-up of the project, such as a blog post.
  articleLink?: string;
  className?: string;
}

export default function ProjectLinks({
  title,
  githubLink,
  siteLink,
  siteLabel = "Live site",
  articleLink,
  className = "",
}: Props) {
  if (!githubLink && !siteLink && !articleLink) return null;
  return (
    <div className={`flex gap-5 text-sm font-medium ${className}`}>
      {siteLink && (
        <Link
          href={siteLink}
          target="_blank"
          aria-label={`${title} ${siteLabel}`}
          className="-my-2 inline-flex items-center gap-1.5 py-2 text-ink transition-colors hover:text-accent"
        >
          <FiExternalLink aria-hidden />
          {siteLabel}
        </Link>
      )}
      {githubLink && (
        <Link
          href={githubLink}
          target="_blank"
          aria-label={`${title} source code on GitHub`}
          className="-my-2 inline-flex items-center gap-1.5 py-2 text-ink transition-colors hover:text-accent"
        >
          <FiGithub aria-hidden />
          Code
        </Link>
      )}
      {articleLink && (
        <Link
          href={articleLink}
          target="_blank"
          aria-label={`Article about ${title}`}
          className="-my-2 inline-flex items-center gap-1.5 py-2 text-ink transition-colors hover:text-accent"
        >
          <FiBookOpen aria-hidden />
          Article
        </Link>
      )}
    </div>
  );
}
