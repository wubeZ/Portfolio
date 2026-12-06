"use client";

import { describeUsage, techKey, techLabel } from "@/lib/tech";
import { useTechFilter } from "../tech/TechFilter";

interface Props {
  items: string[];
  className?: string;
}

// The technologies of a role or project, in the mono face since they are code
// identifiers. Each one is a button that filters the page by it, or clears the
// filter when it's already selected. The selected one is highlighted, to show
// why the role or project matched.
export default function TechList({ items, className = "" }: Props) {
  const { selected, select, getUsage } = useTechFilter();

  return (
    <ul
      className={`-my-2 flex flex-wrap gap-x-5 font-mono text-[0.8125rem] text-muted ${className}`}
    >
      {items.map((item) => {
        const key = techKey(item);
        const pressed = selected?.key === key;
        const usage = getUsage(key);
        return (
          <li key={item}>
            {/* relative z-10 keeps it above the stretched link on project cards. */}
            <button
              type="button"
              aria-pressed={pressed}
              title={usage ? `Used in ${describeUsage(usage)}` : undefined}
              onClick={() => select(pressed ? null : key)}
              className={`relative z-10 min-w-6 py-2 underline decoration-line decoration-dotted underline-offset-4 transition-colors hover:text-ink hover:decoration-ink hover:decoration-solid ${
                pressed ? "font-medium text-accent hover:text-accent" : ""
              }`}
            >
              {techLabel(item)}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
