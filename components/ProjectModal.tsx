"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ArrowUpRight, Trophy, Clock } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.slug}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="terminal-scroll relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-elevated shadow-2xl"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border-line bg-elevated/95 px-5 py-3.5 backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-xs text-fg-muted">
                <span className="text-accent">~/projects/</span>
                <span className="text-fg">{project.slug}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-line bg-subtle/60 text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Thumbnail */}
            <div className="border-b border-border-line bg-bg/60 px-6 py-4">
              <div className="aspect-[16/8.5] w-full overflow-hidden rounded-lg">
                <ProjectArtwork artwork={project.artwork} />
              </div>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-muted">
                    {project.category} · {project.year}
                  </span>
                  {project.award && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] text-amber-500 dark:text-amber-300">
                      <Trophy className="h-3 w-3" />
                      {project.award}
                    </span>
                  )}
                  {project.status && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent">
                      <Clock className="h-3 w-3" />
                      {project.status}
                    </span>
                  )}
                </div>
                <h3
                  id={`modal-title-${project.slug}`}
                  className="text-2xl font-semibold tracking-tight text-fg"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-fg-muted">{project.tagline}</p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-border-line bg-bg/60 p-3"
                  >
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-fg-subtle">
                      {m.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-medium text-accent">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Narrative */}
              <div className="space-y-3 text-sm leading-relaxed text-fg-muted">
                {project.longDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Key highlights */}
              <div>
                <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2 text-sm text-fg-muted">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border-line bg-subtle/70 px-2.5 py-1 font-mono text-[11px] text-fg"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 border-t border-border-line pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-mono text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View on GitHub</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-elevated px-4 py-2 font-mono text-xs font-medium text-fg transition-colors hover:border-accent-border hover:text-accent"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-line bg-subtle/50 px-4 py-2 font-mono text-xs text-fg-muted transition-colors hover:border-accent-border hover:text-accent"
                >
                  <span>Open full page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
