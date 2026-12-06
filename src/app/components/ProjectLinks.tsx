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
          className="hit-area -my-2 inline-flex items-center gap-1.5 py-2 text-muted transition-colors hover:text-ink"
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
          className="hit-area -my-2 inline-flex items-center gap-1.5 py-2 text-muted transition-colors hover:text-ink"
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
          className="hit-area -my-2 inline-flex items-center gap-1.5 py-2 text-muted transition-colors hover:text-ink"
        >
          <FiBookOpen aria-hidden />
          Article
        </Link>
      )}
    </div>
  );
}
