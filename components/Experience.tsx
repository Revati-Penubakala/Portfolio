"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { skillGroups } from "@/lib/site";

const FLOAT_CLASSES = ["animate-float-1", "animate-float-2", "animate-float-3", "animate-float-4"];

const BUBBLE_POSITIONS = [
  { left: "12%", top: "22%" },
  { left: "58%", top: "18%" },
  { left: "18%", top: "58%" },
  { left: "62%", top: "54%" },
];

export function Experience() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-20">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
            Experience
          </h2>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Technical skills and focus areas
          </p>
        </ScrollReveal>

        <div className="mt-10">
          {/* Bubbles container */}
          <div
            className="relative min-h-[320px] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] sm:min-h-[360px]"
            style={{ minHeight: 320 }}
          >
            {skillGroups.map((group, i) => (
              <button
                key={group.title}
                type="button"
                onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
                className={`absolute flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/80 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 sm:h-28 sm:w-28 ${FLOAT_CLASSES[i]} ${selectedIndex === i ? "ring-2 ring-[var(--color-accent)] ring-offset-2" : ""}`}
                style={{
                  left: BUBBLE_POSITIONS[i].left,
                  top: BUBBLE_POSITIONS[i].top,
                  background: "linear-gradient(145deg, #ffffff 0%, #f0f7ff 50%, #e8f0fe 100%)",
                  boxShadow: "0 8px 24px rgba(59, 130, 246, 0.12), 0 2px 8px rgba(0,0,0,0.06)",
                }}
                aria-label={`Show ${group.title} skills`}
              >
                <span
                  className="px-2 text-center text-xs font-semibold leading-tight text-[var(--color-text)] sm:text-sm"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {group.title.replace(/\s*[\/&]\s*/g, "\n")}
                </span>
              </button>
            ))}
          </div>

          {/* Skill set panel when a bubble is selected */}
          <AnimatePresence mode="wait">
            {selectedIndex !== null && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="mt-8"
              >
                <GlassCard className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[var(--color-text)]">
                      {skillGroups[selectedIndex].title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      className="rounded-lg px-3 py-1.5 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-text)]"
                    >
                      Close
                    </button>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {skillGroups[selectedIndex].skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                      >
                        <span className="text-[var(--color-text)]">
                          {skill.name}
                        </span>
                        <span className="shrink-0 text-[var(--color-text-muted)]">
                          {skill.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hint when nothing selected */}
          {selectedIndex === null && (
            <p className="mt-4 text-center text-sm text-[var(--color-text-muted)]">
              Click a bubble to view skills
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
