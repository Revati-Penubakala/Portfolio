"use client";

import { person, links } from "@/lib/site";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";

export function Contact() {
  return (
    <section id="contact" className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] py-16 sm:py-20">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
            Contact Me
          </h2>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Reach out for opportunities or collaboration
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${person.email}`}
              className="inline-flex items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-alt)]"
            >
              {person.email}
            </a>
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-alt)]"
              >
                LinkedIn
              </a>
            )}
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-alt)]"
              >
                GitHub
              </a>
            )}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
