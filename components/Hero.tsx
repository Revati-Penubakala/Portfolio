"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { person, links } from "@/lib/site";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] pt-12 pb-16 sm:pt-16 sm:pb-20">
      <Container as="section" className="relative">
        <motion.div
          className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-[var(--color-border)] bg-[var(--color-surface-alt)] sm:h-40 sm:w-40">
              <Image
                src="/avatar.png"
                alt={`${person.name} — ${person.headline}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 128px, 160px"
                priority
              />
            </div>
          </div>
          <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
              {person.name}
            </h1>
            <p className="mt-1 text-lg text-[var(--color-text-muted)]">
              {person.headline}
            </p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {person.tagline}
            </p>
            <p className="mt-4 text-[var(--color-text)] leading-relaxed">
              {person.summaryWithMetrics}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button href="#contact" variant="primary">
                Contact Info
              </Button>
              <Button href="#projects" variant="secondary">
                View Projects
              </Button>
              {links.linkedin && (
                <Button href={links.linkedin} variant="ghost" external>
                  LinkedIn
                </Button>
              )}
              {links.github && (
                <Button href={links.github} variant="ghost" external>
                  GitHub
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
