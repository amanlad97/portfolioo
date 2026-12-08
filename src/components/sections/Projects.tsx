import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <Section id="projects" number="04" title="Projects">
      <div className="grid gap-3">
        {projects.map((project) => {
          const href = project.github || project.link;
          return (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-line bg-card p-6"
            >
              <header className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium leading-7 text-fg">{project.title}</h3>
                  {project.award && (
                    <p className="mt-1 flex items-center gap-2 font-mono text-xs text-muted">
                      <span className="h-2 w-2 rounded-full bg-positive" aria-hidden="true" />
                      {project.award}
                    </p>
                  )}
                </div>
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm text-fg transition-colors duration-150 ease-out hover:bg-raised-hover"
                  >
                    <Icon name={project.github ? "github" : "arrowUpRight"} />
                    {project.github ? "Code" : "Post"}
                  </a>
                )}
              </header>

              <p className="max-w-[44rem] text-[15px] leading-6 text-fg-2">
                {project.description}
              </p>

              <p className="mt-4 text-sm text-fg">{project.features.join(" · ")}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li key={tech} className="rounded-md bg-raised px-2 py-1 font-mono text-xs text-fg-2">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
