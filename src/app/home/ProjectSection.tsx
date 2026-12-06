import Link from "next/link";
import { FiGithub } from "react-icons/fi";

import Section from "../components/Section";
import ProjectExplorer from "../tech/ProjectExplorer";
import { Project } from "@/lib/types";
import { ReactNode } from "react";

const ProjectSection = ({
  projects,
  filter,
}: {
  projects: Project[];
  filter?: ReactNode;
}) => {
  return (
    <Section
      id="projects"
      title="Selected work"
      intro="What each project is, what I built, and where to see it."
    >
      {filter && <div className="-mt-2 mb-10">{filter}</div>}
      <ProjectExplorer projects={projects} />
      <Link
        href="https://github.com/wubeZ"
        target="_blank"
        className="mt-10 inline-flex items-center gap-2 py-2.5 font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
      >
        <FiGithub aria-hidden />
        More on GitHub
      </Link>
    </Section>
  );
};

export default ProjectSection;
