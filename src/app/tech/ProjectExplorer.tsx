"use client";

import { Project } from "@/lib/types";
import { describeUsage, usesTech } from "@/lib/tech";
import ProjectRow from "../components/ProjectRow";
import { useTechFilter } from "./TechFilter";

// The project list. A selected technology (from the hero, a project, a role or
// the command menu) narrows it to the projects that use it.
export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const { selected } = useTechFilter();

  const visible = selected
    ? projects.filter((project) => usesTech(project, selected.key))
    : projects;

  return (
    <div>
      {/* The bottom bar announces counts; this covers the empty case only. */}
      {selected && selected.projects === 0 && (
        <p className="text-muted">
          No projects with {selected.label} here yet. It&apos;s used in{" "}
          {describeUsage(selected)} under Experience.
        </p>
      )}

      {visible.length > 0 && (
        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {visible.map((project) => (
            <li key={project.title}>
              <ProjectRow {...project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
