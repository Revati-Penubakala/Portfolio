"use client";

import { GlassCard } from "@/components/GlassCard";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  experienceCard,
  educationCard,
  aboutBio,
} from "@/lib/site";

export function About() {
  return (
    <section id="about" className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] py-16 sm:py-20">
      <Container>
        <ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                Get To Know More
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                About Me
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <GlassCard className="p-5">
                  <h3 className="font-semibold text-[var(--color-text)]">
                    {experienceCard.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {experienceCard.years}
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-text)]">
                    {experienceCard.focus}
                  </p>
                </GlassCard>
                <GlassCard className="p-5">
                  <h3 className="font-semibold text-[var(--color-text)]">
                    Education
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text)]">
                    {educationCard.degree} — {educationCard.field}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {educationCard.school}, {educationCard.location}
                  </p>
                </GlassCard>
              </div>
              <p className="text-[var(--color-text)] leading-relaxed">
                {aboutBio}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
