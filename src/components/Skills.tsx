import { skills } from "@/data/portfolio";
import { Section } from "./Section";

const groups: { key: keyof typeof skills; label: string }[] = [
  { key: "languages", label: "Languages" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "data", label: "Data & ML" },
  { key: "tools", label: "Tools" },
];

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="Tech stack">
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {groups.map(({ key, label }) => (
          <div key={key}>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-text-muted">
              {label}
            </h3>
            <ul className="flex flex-wrap gap-1.5 sm:gap-2">
              {skills[key].map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-border-subtle bg-surface-raised px-2.5 py-1.5 text-sm text-text transition-colors hover:border-accent/30 sm:px-3 sm:py-2"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
