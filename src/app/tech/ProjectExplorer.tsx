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
          {describeUsage(selected)} under{" "}
          <a
            href="#experience"
            className="underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            Experience
          </a>
          .
        </p>
      )}

      {visible.length > 0 && (
        <ul className="-mt-8 divide-y divide-line">
          {visible.map((project) => (
            <li key={project.title}>
              <ProjectRow
                {...project}
                featured={project.title === projects[0].title}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
