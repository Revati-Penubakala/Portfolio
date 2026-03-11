"use client";

import { GlassCard } from "@/components/GlassCard";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { certifications } from "@/lib/site";

export function Certifications() {
  if (certifications.length === 0) {
    return (
      <section id="certifications" className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-20">
        <Container>
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Certifications
            </h2>
            <p className="mt-4 text-[var(--color-text-muted)]">
              Certifications can be added in <code className="rounded bg-[var(--color-surface-alt)] px-1.5 py-0.5 text-sm">lib/site.ts</code>.
            </p>
          </ScrollReveal>
        </Container>
      </section>
    );
  }

  return (
    <section id="certifications" className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-20">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
            Certifications
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {certifications.map((cert) => (
            <ScrollReveal key={cert.name}>
              <GlassCard className="p-5">
                <h3 className="font-semibold text-[var(--color-text)]">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                  {cert.issuer}
                </p>
                {cert.date && (
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {cert.date}
                  </p>
                )}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline"
                  >
                    View credential →
                  </a>
                )}
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
