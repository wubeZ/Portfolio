import Link from "next/link";
import { Social } from "@/lib/types";

export default function SocialLinks({ socials }: { socials: Social[] }) {
  return (
    <ul className="-m-2 flex gap-1 text-[1.375rem]">
      {socials.map(({ title, link, icon }) => (
        <li key={link}>
          <Link
            href={link}
            target={link.startsWith("mailto:") ? undefined : "_blank"}
            aria-label={title}
            className="hit-area block p-2 text-muted transition-colors hover:text-ink"
          >
            {icon}
          </Link>
        </li>
      ))}
    </ul>
  );
}
