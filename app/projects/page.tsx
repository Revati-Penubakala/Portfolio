import Link from "next/link";
import { Container } from "@/components/Container";
import { featuredProjects } from "@/lib/site";
import { GlassCard } from "@/components/GlassCard";
import Image from "next/image";

export const metadata = {
  title: "Projects",
  description: "Selected projects and case studies",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[var(--color-surface)]">
      <Container as="section" className="py-12 sm:py-16">
        <Link
          href="/"
          className="text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
        >
          ← Back to home
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
          Projects
        </h1>
        <p className="mt-2 text-[var(--color-text-muted)]">
          Selected work and case studies
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <GlassCard key={project.slug} className="overflow-hidden">
              <div className="relative aspect-video w-full bg-[var(--color-surface-alt)]">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="p-5">
                <h2 className="font-semibold text-[var(--color-text)]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  {project.summary}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text)]">
                  {project.problem}
                </p>
                <ul className="mt-2 list-inside list-disc text-sm text-[var(--color-text)]">
                  {project.impact.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--color-surface-alt)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  <span className="font-semibold text-[var(--color-text)]">Teams benefited: </span>
                  {project.whoBenefited}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </Container>
    </main>
  );
}
