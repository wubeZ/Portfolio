import Link from "next/link";
import { FiGithub } from "react-icons/fi";

import Section from "../components/Section";
import ProjectExplorer from "../tech/ProjectExplorer";
import { Project } from "@/lib/types";

const ProjectSection = ({ projects }: { projects: Project[] }) => {
  return (
    <Section
      id="projects"
      title="Selected work"
      intro="What each project is, what I built, and where to see it."
    >
      <ProjectExplorer projects={projects} />
      <Link
        href="https://github.com/wubeZ"
        target="_blank"
        className="mt-12 inline-flex items-center gap-2 font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
      >
        <FiGithub aria-hidden />
        More on GitHub
      </Link>
    </Section>
  );
};

export default ProjectSection;
