"use client";

import { techKey, techLabel } from "@/lib/tech";
import { useTechFilter } from "../tech/TechFilter";

interface Props {
  items: string[];
  className?: string;
}

// The technologies of a project, in the mono face since they are code
// identifiers. Plain text: filtering lives in the toggle above the projects
// and in the command menu. The selected technology is highlighted, to show why
// the project matched.
export default function TechList({ items, className = "" }: Props) {
  const { selected } = useTechFilter();

  return (
    <ul
      aria-label="Technologies"
      className={`flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.8125rem] text-muted ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className={
            selected?.key === techKey(item) ? "font-medium text-accent" : ""
          }
        >
          {techLabel(item)}
        </li>
      ))}
    </ul>
  );
}
