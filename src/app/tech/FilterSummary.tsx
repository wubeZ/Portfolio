"use client";

import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import { describeUsage, plural } from "@/lib/tech";
import { useTechFilter } from "./TechFilter";

function SectionLink({ id, children }: { id: string; children: string }) {
  return (
    <a
      href={`#${id}`}
      className="-my-1.5 whitespace-nowrap py-1.5 underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
    >
      {children}
    </a>
  );
}

// While a technology is selected, a small bar at the bottom of the screen says
// where it's used, links to those sections and clears the filter.
export default function FilterSummary() {
  const { selected, select } = useTechFilter();

  // Room at the bottom of the page while the bar shows, so it never covers
  // the footer's last lines.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-filter-bar", !!selected);
  }, [selected]);

  return (
    <>
      {/* Always mounted, so screen readers announce each change of filter. */}
      <p role="status" className="sr-only">
        {selected
          ? `Showing where ${selected.label} is used: ${describeUsage(selected)}.`
          : ""}
      </p>
      {selected && (
        <Bar
          label={selected.label}
          roles={selected.roles}
          projects={selected.projects}
          onClear={() => select(null)}
        />
      )}
    </>
  );
}

function Bar({
  label,
  roles,
  projects,
  onClear,
}: {
  label: string;
  roles: number;
  projects: number;
  onClear: () => void;
}) {
  return (
    <div
      role="region"
      aria-label="Technology filter"
      className="pointer-events-none fixed inset-x-4 bottom-6 z-30 flex justify-center motion-safe:animate-menu-in"
    >
      <div className="pointer-events-auto flex w-fit max-w-full items-center gap-3 rounded-full border border-line bg-surface/95 py-1.5 pl-4 pr-1.5 text-sm shadow-lg backdrop-blur-md">
        <span className="truncate font-mono font-medium text-accent">
          {label}
        </span>
        <span className="flex gap-3 text-muted">
          {roles > 0 && (
            <SectionLink id="experience">{plural(roles, "role")}</SectionLink>
          )}
          {projects > 0 && (
            <SectionLink id="projects">
              {plural(projects, "project")}
            </SectionLink>
          )}
        </span>
        <button
          type="button"
          onClick={onClear}
          aria-label={`Clear the ${label} filter`}
          className="hit-area rounded-full p-2 text-muted transition-colors hover:bg-canvas hover:text-ink"
        >
          <FiX aria-hidden />
        </button>
      </div>
    </div>
  );
}
