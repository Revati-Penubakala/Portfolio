"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { featuredProjects } from "@/lib/site";
import type { FeaturedProject as ProjectType } from "@/lib/site";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";

const CARD_WIDTH = 380;
const GAP = 24;
const SLOT_WIDTH = CARD_WIDTH + GAP;

function ProjectSlide({
  project,
  index,
  isActive,
  scrollLeft,
  containerWidth,
  leftMargin,
  onClick,
}: {
  project: ProjectType;
  index: number;
  isActive: boolean;
  scrollLeft: number;
  containerWidth: number;
  leftMargin: number;
  onClick: () => void;
}) {
  const cardCenterInContent = leftMargin + (index + 0.5) * SLOT_WIDTH;
  const viewportCenter = scrollLeft + containerWidth / 2;
  const scale = isActive ? 1 : 0.84;

  return (
    <div
      className="flex shrink-0 snap-center justify-center"
      style={{ width: SLOT_WIDTH, minWidth: SLOT_WIDTH }}
    >
      <button
        type="button"
        onClick={onClick}
        className="flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 rounded-2xl"
        style={{ width: CARD_WIDTH }}
      >
        <motion.div
          className="w-full overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
          animate={{ scale }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="relative aspect-video w-full bg-[var(--color-surface-alt)]">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 400px) 320px, 380px"
            />
          </div>
          <div className={`p-4 text-left ${isActive ? "" : "py-3"}`}>
            <h3 className="font-semibold text-[var(--color-text)]">
              {project.title}
            </h3>
            {isActive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="mt-3 space-y-2 text-sm"
              >
                <p className="text-[var(--color-text-muted)]">
                  {project.summary}
                </p>
                <p className="text-[var(--color-text)]">
                  <span className="font-medium">What it does:</span>{" "}
                  {project.problem}
                </p>
                <ul className="list-inside list-disc space-y-0.5 text-[var(--color-text)]">
                  {project.impact.slice(0, 3).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--color-surface-alt)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="pt-2 text-[var(--color-text-muted)]">
                  <span className="font-semibold text-[var(--color-text)]">Teams benefited: </span>
                  {project.whoBenefited}
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </button>
    </div>
  );
}

export function Projects() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const leftMargin = containerWidth > 0
    ? Math.max(0, containerWidth / 2 - SLOT_WIDTH / 2)
    : 0;
  const rightMargin = leftMargin;

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setScrollLeft(el.scrollLeft);
    if (containerWidth <= 0) return;
    const index = Math.round(el.scrollLeft / SLOT_WIDTH);
    setActiveIndex(Math.max(0, Math.min(index, featuredProjects.length - 1)));
  }, [containerWidth]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (el) {
        setContainerWidth(el.getBoundingClientRect().width);
      }
    });
    ro.observe(el);
    setContainerWidth(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => el.removeEventListener("scroll", updateScrollState);
  }, [updateScrollState]);

  useEffect(() => {
    updateScrollState();
  }, [containerWidth, updateScrollState]);

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const target = index * SLOT_WIDTH;
    el.scrollTo({ left: target, behavior: "smooth" });
    setActiveIndex(index);
  };

  return (
    <section id="projects" className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] py-16 sm:py-20">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
            Projects
          </h2>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Selected work and case studies.{" "}
            <a href="/projects" className="font-medium text-[var(--color-accent)] hover:underline">
              View all projects →
            </a>
          </p>
        </ScrollReveal>
        <div className="mt-10 -mx-4 sm:-mx-6 lg:-mx-8">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto overflow-y-visible pb-4 snap-x snap-mandatory"
            style={{
              scrollbarWidth: "thin",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {containerWidth > 0 ? (
              <>
                <div style={{ width: leftMargin, minWidth: leftMargin, flexShrink: 0 }} />
                {featuredProjects.map((project, i) => (
                  <ProjectSlide
                    key={project.slug}
                    project={project}
                    index={i}
                    isActive={activeIndex === i}
                    scrollLeft={scrollLeft}
                    containerWidth={containerWidth}
                    leftMargin={leftMargin}
                    onClick={() => scrollToIndex(i)}
                  />
                ))}
                <div style={{ width: rightMargin, minWidth: rightMargin, flexShrink: 0 }} />
              </>
            ) : (
              featuredProjects.map((project, i) => (
                <ProjectSlide
                  key={project.slug}
                  project={project}
                  index={i}
                  isActive={activeIndex === i}
                  scrollLeft={0}
                  containerWidth={1}
                  leftMargin={0}
                  onClick={() => scrollToIndex(i)}
                />
              ))
            )}
          </div>
          <div className="mt-6 flex justify-center gap-2 px-4 sm:px-6 lg:px-8">
            {featuredProjects.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToIndex(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  activeIndex === i
                    ? "w-6 bg-[var(--color-accent)]"
                    : "w-2 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]"
                }`}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
