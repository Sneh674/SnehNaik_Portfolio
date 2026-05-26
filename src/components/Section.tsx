import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, label, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-16 px-4 py-10 sm:scroll-mt-20 sm:px-6 sm:py-12 md:py-14 ${className}`}>
      <div className="mx-auto max-w-5xl">
        <p className="section-label mb-1.5 sm:mb-2">{label}</p>
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-text sm:mb-8 sm:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
