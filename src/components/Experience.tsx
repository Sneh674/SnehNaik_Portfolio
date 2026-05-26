import { experience } from "@/data/portfolio";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I've worked">
      <ol className="relative space-y-0 border-l border-border-subtle pl-5 sm:pl-8">
        {experience.map((job, i) => (
          <li key={i} className="relative pb-6 last:pb-0 sm:pb-8">
            <span
              className="absolute -left-[calc(1.25rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-surface sm:-left-[calc(2rem+5px)]"
              aria-hidden
            />
            <div className="rounded-xl border border-border-subtle bg-surface-raised p-4 transition-colors hover:border-border sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-text sm:text-lg">{job.role}</h3>
                  <p className="text-sm text-accent sm:text-base">{job.company}</p>
                </div>
                <time className="font-mono text-xs text-text-muted sm:whitespace-nowrap">
                  {job.period}
                </time>
              </div>
              <p className="mt-1 text-sm text-text-muted">{job.location}</p>
              <p className="mt-2 text-sm text-text sm:mt-3">{job.description}</p>
              <ul className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
                {job.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2 text-sm text-text-muted leading-relaxed">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md bg-surface-overlay px-2 py-1 font-mono text-xs text-text"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
