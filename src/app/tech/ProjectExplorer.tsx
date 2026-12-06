"use client";

import { Project } from "@/lib/types";
import { describeUsage, usesTech } from "@/lib/tech";
import ProjectRow from "../components/ProjectRow";
import { useTechFilter } from "./TechFilter";
import { filterTransition } from "./transitionName";

// The project list. A selected technology (from the filter row, the command
// menu or a ?tech= link) narrows it to the projects that use it.
export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const { selected } = useTechFilter();

  const visible = selected
    ? projects.filter((project) => usesTech(project, selected.key))
    : projects;
  // The first three get full rows; the rest are listed lighter below them.
  const main = visible.filter((project) => projects.indexOf(project) < 3);
  const more = visible.filter((project) => projects.indexOf(project) >= 3);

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

      {main.length > 0 && (
        <ul className="-mt-8 divide-y divide-line">
          {main.map((project) => (
            <li
              key={project.title}
              style={filterTransition(`project ${project.title}`)}
            >
              <ProjectRow
                {...project}
                tier={project === projects[0] ? "featured" : "main"}
              />
            </li>
          ))}
        </ul>
      )}
      {more.length > 0 && (
        <div className={main.length > 0 ? "mt-10" : ""}>
          {/* Without main rows above, the label would head an otherwise
              unsplit list, so the rows just continue. */}
          {main.length > 0 && (
            <h3
              style={filterTransition("more projects")}
              className="border-b border-line pb-3 text-sm font-semibold text-muted"
            >
              More projects
            </h3>
          )}
          <ul className="divide-y divide-line">
            {more.map((project) => (
              <li
                key={project.title}
                style={filterTransition(`project ${project.title}`)}
              >
                <ProjectRow {...project} tier="compact" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
