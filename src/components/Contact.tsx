import { site, social } from "@/data/portfolio";
import { Section } from "./Section";

export function Contact() {
  const links = [
    { label: "Email", href: `mailto:${site.email}`, value: site.email },
    { label: "Phone", href: `tel:${site.phone.replace(/\s/g, "")}`, value: site.phone },
    ...(social.github ? [{ label: "GitHub", href: social.github, value: "GitHub" }] : []),
    ...(social.linkedin ? [{ label: "LinkedIn", href: social.linkedin, value: "LinkedIn" }] : []),
    ...(social.leetcode ? [{ label: "LeetCode", href: social.leetcode, value: "LeetCode" }] : []),
  ];

  return (
    <Section id="contact" label="Contact" title="Get in touch">
      <p className="mb-5 max-w-xl text-text-muted sm:mb-6">
        I&apos;m open to internships, collaborations, and full-time opportunities.
        Reach out — I typically respond within a day.
      </p>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group rounded-xl border border-border-subtle bg-surface-raised p-4 transition-colors hover:border-accent/40 sm:p-5"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
              {link.label}
            </p>
            <p className="mt-2 font-medium text-text group-hover:text-accent transition-colors">
              {link.value}
            </p>
          </a>
        ))}
      </div>
      <p className="mt-4 text-sm text-text-muted sm:mt-5">{site.location}</p>
    </Section>
  );
}
