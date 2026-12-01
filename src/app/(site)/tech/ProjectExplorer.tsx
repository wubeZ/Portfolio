"use client";

import { ShowcaseProject } from "@/lib/projects";
import { describeUsage, usesTech } from "@/lib/tech";
import ProjectCard from "../components/ProjectCard";
import OtherProjectCard from "../components/OtherProjectCard";
import { useTechFilter } from "./TechFilter";

// The project list. A selected technology (from the hero, a card, a role or
// the command menu) narrows it to the projects that use it.
export default function ProjectExplorer({
  projects,
}: {
  projects: ShowcaseProject[];
}) {
  const { selected } = useTechFilter();

  const visible = selected
    ? projects.filter((project) => usesTech(project, selected.key))
    : projects;
  const featured = visible.filter((project) => project.featured);
  const others = visible.filter((project) => !project.featured);

  return (
    <div>
      {/* Keeps its height when empty, so selecting a technology doesn't shift the list. */}
      <p role="status" className="-mt-6 mb-6 min-h-6 text-sm text-muted">
        {selected &&
          (selected.projects > 0
            ? `${describeUsage({ roles: 0, projects: selected.projects })} built with ${selected.label}.`
            : `No projects with ${selected.label} here yet. It's used in ${describeUsage(selected)} under Experience.`)}
      </p>

      {featured.length > 0 && (
        <div className="space-y-20 sm:space-y-28">
          {featured.map((project, index) => (
            <ProjectCard key={project.title} index={index} {...project} />
          ))}
        </div>
      )}

      {others.length > 0 && (
        <ul
          className={`grid gap-4 sm:grid-cols-2 ${featured.length > 0 ? "mt-20 sm:mt-28" : ""}`}
        >
          {others.map((project) => (
            <li key={project.title} className="flex">
              <OtherProjectCard {...project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
