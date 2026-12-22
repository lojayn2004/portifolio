"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Trophy, Clock, Maximize2 } from "lucide-react";
import { portfolio, type Project } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectModal } from "./ProjectModal";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "AI & Testing", "Backend"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects =
    filter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="border-t border-border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                02 / projects
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                Selected Work
              </h2>
              <p className="mt-2 max-w-xl text-sm text-fg-muted sm:text-[15px]">
                Real backend services, Clean Architecture explorations, and award-winning AI testing workflows.
              </p>
            </div>

            {/* Category filter chips */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={cn(
                      "rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
                      active
                        ? "border-accent-border bg-accent-soft text-accent"
                        : "border-border-line bg-elevated text-fg-muted hover:border-border-strong hover:text-fg"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <SectionReveal key={project.slug} delay={idx * 0.06} className="h-full">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                style={{ boxShadow: "var(--shadow-card)" }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-line bg-elevated transition-colors hover:border-accent-border"
              >
                {/* Thumbnail artwork */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative block aspect-[16/9] w-full overflow-hidden border-b border-border-line bg-bg/70 text-left focus-visible:outline-offset-[-2px]"
                >
                  <div className="h-full w-full p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <ProjectArtwork artwork={project.artwork} />
                  </div>
                  <span className="absolute right-3 bottom-3 inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-elevated/90 text-fg-muted opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-fg-subtle">
                      {project.category} · {project.year}
                    </span>
                    {project.award && (
                      <span className="inline-flex items-center gap-1 rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10.5px] text-amber-600 dark:text-amber-300">
                        <Trophy className="h-2.5 w-2.5" />
                        2nd · ITIDA
                      </span>
                    )}
                    {project.status && (
                      <span className="inline-flex items-center gap-1 rounded border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] text-accent">
                        <Clock className="h-2.5 w-2.5" />
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border-line bg-subtle/60 px-2 py-0.5 font-mono text-[10.5px] text-fg-muted"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="rounded border border-border-line bg-subtle/40 px-2 py-0.5 font-mono text-[10.5px] text-fg-subtle">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Card footer actions */}
                  <div className="mt-5 flex items-center justify-between border-t border-border-line pt-4 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-accent transition-colors hover:text-accent-hover"
                    >
                      Quick view
                    </button>

                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-0.5 text-fg-muted transition-colors hover:text-accent"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>

        {/* Subtle GitHub profile footer card */}
        <SectionReveal delay={0.18} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-border-strong bg-elevated/50 px-5 py-4 sm:flex-row sm:items-center">
            <div className="font-mono text-xs text-fg-muted">
              <span className="text-accent">$</span> git clone{" "}
              <span className="text-fg">https://github.com/lojayn2004</span>
              <span className="ml-2 text-fg-subtle">— more experiments & problem-solving repos</span>
            </div>
            <a
              href="https://github.com/lojayn2004"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border-strong bg-elevated px-3 py-1.5 font-mono text-xs text-fg transition-colors hover:border-accent-border hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Visit GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </SectionReveal>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
