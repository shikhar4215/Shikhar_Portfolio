import { projects } from "@/data/portfolio";
import Section from "./Section";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Case studies, led by the number that matters">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={i * 80} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
