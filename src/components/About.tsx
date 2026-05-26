import { about } from "@/data/portfolio";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" label="About" title="Who I am">
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_auto] lg:gap-10">
        <div className="space-y-3 text-text sm:space-y-4">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-text-muted">{p}</p>
          ))}
        </div>
        <ul className="grid grid-cols-3 gap-2 sm:gap-4">
          {about.highlights.map((h) => (
            <li
              key={h.label}
              className="rounded-xl border border-border-subtle bg-surface-raised p-3 text-center sm:p-5"
            >
              <p className="text-xl font-bold text-accent sm:text-3xl">{h.value}</p>
              <p className="mt-0.5 text-[0.65rem] leading-tight text-text-muted sm:mt-1 sm:text-sm">{h.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
