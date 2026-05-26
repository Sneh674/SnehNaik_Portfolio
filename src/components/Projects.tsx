import { projects } from "@/data/portfolio";
import { Section } from "./Section";

export function Projects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <Section id="projects" label="Projects" title="Things I've built">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col rounded-xl border border-border-subtle bg-surface-raised p-4 transition-colors hover:border-border sm:p-5"
          >
            <h3 className="text-base font-semibold text-text transition-colors group-hover:text-accent sm:text-lg">
              {project.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-text sm:mt-3">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-md bg-surface-overlay px-2 py-1 font-mono text-xs text-text"
                >
                  {t}
                </li>
              ))}
            </ul>
            {(project.links.live || project.links.github) && (
              <div className="mt-5 flex gap-4 border-t border-border-subtle pt-4">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent hover:underline"
                  >
                    Live demo →
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text-muted transition-colors hover:text-text"
                  >
                    Source
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
