import { education, certificates, leadership, achievements } from "@/data/portfolio";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" label="Education" title="Academic background">
      <div className="space-y-4 sm:space-y-5">
        {education.map((edu, i) => (
          <article
            key={i}
            className="rounded-xl border border-border-subtle bg-surface-raised p-4 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-text sm:text-lg">{edu.degree}</h3>
              <time className="font-mono text-xs text-text-muted">{edu.period}</time>
            </div>
            <p className="mt-1 text-sm text-accent sm:text-base">{edu.school}</p>
            <p className="text-sm text-text-muted">{edu.location}</p>
            <p className="mt-2 text-sm text-text sm:mt-3">{edu.details}</p>
            {edu.achievements.length > 0 && (
              <ul className="mt-3 space-y-1">
                {edu.achievements.map((a, j) => (
                  <li key={j} className="text-sm text-text-muted">
                    · {a}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

      {certificates.length > 0 && (
        <div className="mt-8 sm:mt-10">
          <h3 className="mb-4 text-lg font-semibold text-text sm:mb-5 sm:text-xl">Certifications</h3>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {certificates.map((c, i) => (
              <li
                key={i}
                className="rounded-xl border border-border-subtle bg-surface-raised p-5"
              >
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-text transition-colors hover:text-accent"
                  >
                    {c.title} →
                  </a>
                ) : (
                  <p className="font-medium text-text">{c.title}</p>
                )}
                <p className="mt-1 text-sm text-text-muted">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {leadership.length > 0 && (
        <div className="mt-8 sm:mt-10">
          <h3 className="mb-4 text-lg font-semibold text-text sm:mb-5 sm:text-xl">Leadership</h3>
          {leadership.map((item, i) => (
            <article
              key={i}
              className="rounded-xl border border-border-subtle bg-surface-raised p-4 sm:p-6"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <h4 className="font-semibold text-text">{item.role}</h4>
                <time className="font-mono text-xs text-text-faint">{item.period}</time>
              </div>
              <p className="mt-1 text-sm text-accent">{item.organization}</p>
              <p className="mt-2 text-sm text-text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      )}

      {achievements.length > 0 && (
        <div className="mt-8 sm:mt-10">
          <h3 className="mb-4 text-lg font-semibold text-text sm:mb-5 sm:text-xl">Research & achievements</h3>
          {achievements.map((a, i) => (
            <article
              key={i}
              className="rounded-xl border border-accent/20 bg-accent-glow p-4 sm:p-6"
            >
              {a.url ? (
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-text transition-colors hover:text-accent"
                >
                  {a.title} →
                </a>
              ) : (
                <h4 className="text-lg font-semibold text-text">{a.title}</h4>
              )}
              <p className="mt-2 text-sm text-text leading-relaxed">{a.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {a.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-surface-overlay px-2 py-1 font-mono text-xs text-accent"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}
