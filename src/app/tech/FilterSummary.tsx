"use client";

import { FiX } from "react-icons/fi";
import { plural } from "@/lib/tech";
import { useTechFilter } from "./TechFilter";

function SectionLink({ id, children }: { id: string; children: string }) {
  return (
    <a
      href={`#${id}`}
      className="-my-1.5 whitespace-nowrap py-1.5 underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
    >
      {children}
    </a>
  );
}

// While a technology is selected, a small bar at the bottom of the screen says
// where it's used, links to those sections and clears the filter.
export default function FilterSummary() {
  const { selected, select } = useTechFilter();
  if (!selected) return null;

  return (
    <div
      role="region"
      aria-label="Technology filter"
      className="fixed bottom-6 left-4 right-20 z-30 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 motion-safe:animate-menu-in"
    >
      <div className="flex w-fit max-w-full items-center gap-3 rounded-full border border-line bg-surface/95 py-1.5 pl-4 pr-1.5 text-sm shadow-lg backdrop-blur-md">
        <span className="truncate font-mono font-medium text-accent">
          {selected.label}
        </span>
        <span className="flex gap-3 text-muted">
          {selected.roles > 0 && (
            <SectionLink id="experience">
              {plural(selected.roles, "role")}
            </SectionLink>
          )}
          {selected.projects > 0 && (
            <SectionLink id="projects">
              {plural(selected.projects, "project")}
            </SectionLink>
          )}
        </span>
        <button
          type="button"
          onClick={() => select(null)}
          aria-label={`Clear the ${selected.label} filter`}
          className="rounded-full p-2 text-muted transition-colors hover:bg-canvas hover:text-ink"
        >
          <FiX aria-hidden />
        </button>
      </div>
    </div>
  );
}
