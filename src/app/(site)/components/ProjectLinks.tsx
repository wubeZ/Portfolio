import Link from "next/link";
import { FiBookOpen, FiExternalLink, FiGithub } from "react-icons/fi";

interface Props {
  title: string;
  githubLink?: string;
  siteLink?: string;
  // A write-up of the project, such as a blog post.
  articleLink?: string;
  className?: string;
}

export default function ProjectLinks({
  title,
  githubLink,
  siteLink,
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
          aria-label={`${title} live site`}
          className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
        >
          <FiExternalLink aria-hidden />
          Live site
        </Link>
      )}
      {githubLink && (
        <Link
          href={githubLink}
          target="_blank"
          aria-label={`${title} source code on GitHub`}
          className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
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
          className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
        >
          <FiBookOpen aria-hidden />
          Article
        </Link>
      )}
    </div>
  );
}
