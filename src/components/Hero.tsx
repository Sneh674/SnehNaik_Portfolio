import type { ReactNode } from "react";
import { site, social } from "@/data/portfolio";

function SocialIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-muted transition-colors hover:border-accent/40 hover:text-accent"
    >
      {children}
    </a>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden px-4 pt-20 pb-10 sm:min-h-[75vh] sm:px-6 sm:pt-24 sm:pb-12">
      <div
        className="glow-orb -top-32 left-1/4 h-96 w-96 bg-accent/20"
        aria-hidden
      />
      <div
        className="glow-orb top-1/3 right-0 h-64 w-64 bg-accent-dim/10"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-5xl animate-fade-up gap-8 sm:gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div className="order-2 min-w-0 lg:order-1">
        <p className="section-label mb-3 sm:mb-4">{site.availability}</p>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
          Hi, I&apos;m{" "}
          <span className="text-accent">{site.name.split(" ")[0]}</span>
          <span className="text-text-muted">.</span>
        </h1>
        <p className="mt-2 font-mono text-base text-text sm:text-xl">
          {site.title}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:mt-5 sm:text-lg">
          {site.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-surface transition-opacity hover:opacity-90 sm:px-6 sm:py-3"
          >
            View projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent/40 hover:text-accent sm:px-6 sm:py-3"
          >
            Download resume
          </a>
        </div>

        <div className="mt-6 flex items-center gap-3 sm:mt-8">
          <SocialIcon href={social.github} label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </SocialIcon>
          <SocialIcon href={social.linkedin} label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </SocialIcon>
          <SocialIcon href={social.leetcode} label="LeetCode">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.483 2.004c.84-.84 2.207-.84 3.047 0l6.456 6.456c.84.84.84 2.207 0 3.047l-6.456 6.456c-.84.84-2.207.84-3.047 0l-6.456-6.456a2.15 2.15 0 010-3.047l6.456-6.456zm-1.06 1.06L5.967 9.52a.65.65 0 000 .92l6.456 6.456a.65.65 0 00.92 0l6.456-6.456a.65.65 0 000-.92L12.343 3.064a.65.65 0 00-.92 0zM8.5 7.5h7v1h-7v-1zm0 3h7v1h-7v-1zm0 3h5v1h-5v-1z" />
            </svg>
          </SocialIcon>
        </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative shrink-0">
            <div
              className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/50 via-accent/20 to-transparent opacity-80"
              aria-hidden
            />
            <img
              src={site.photoUrl}
              alt={site.name}
              width={288}
              height={288}
              className="relative h-40 w-40 rounded-2xl border border-border-subtle object-cover object-center shadow-xl sm:h-52 sm:w-52 lg:h-64 lg:w-64 xl:h-72 xl:w-72"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
