import HomeSection, { toItems } from "./home/HomeSection";
import StackDiagram from "./tech/StackDiagram";
import { STACK_LAYERS } from "@/lib/stack";
import AboutSection from "./home/AboutSection";
import ExperienceSection from "./home/ExperienceSection";
import ProjectSection from "./home/ProjectSection";
import TestimonialsSection from "./home/TestimonialsSection";
import ContactSection from "./home/ContactSection";
import CommandMenu, { MenuProject } from "./components/CommandMenu";
import FilterSummary from "./tech/FilterSummary";
import PersonJsonLd from "./components/PersonJsonLd";
import { TechFilterProvider } from "./tech/TechFilter";
import { experience } from "@/lib/experience";
import { projects } from "@/lib/projects";
import { countTechUsage, usesTech } from "@/lib/tech";
import { Project } from "@/lib/types";

function toMenuProject(project: Project): MenuProject[] {
  if (project.siteLink) {
    return [
      { title: project.title, href: project.siteLink, kind: "Live site" },
    ];
  }
  if (project.githubLink) {
    return [{ title: project.title, href: project.githubLink, kind: "Code" }];
  }
  // Private client work has no link, so the menu jumps to it on the page.
  return [{ title: project.title, href: "#projects", kind: "Selected work" }];
}

// The filter row only offers technologies that at least one project uses, so
// every chip finds something.
const FILTER_LAYERS = STACK_LAYERS.map((layer) => ({
  name: layer.name,
  builds: layer.builds,
  items: toItems(layer.items).filter((item) =>
    projects.some((project) => usesTech(project, item.key)),
  ),
})).filter((layer) => layer.items.length > 0);

// Work first, since that's what clients look for, then what clients say about
// it, then who I am and the track record.
export default function Home() {
  return (
    <TechFilterProvider usage={countTechUsage(experience, projects)}>
      <PersonJsonLd />
      <HomeSection />
      <ProjectSection
        projects={projects}
        filter={<StackDiagram layers={FILTER_LAYERS} />}
      />
      <TestimonialsSection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
      <CommandMenu projects={projects.flatMap(toMenuProject)} />
      <FilterSummary />
    </TechFilterProvider>
  );
}
