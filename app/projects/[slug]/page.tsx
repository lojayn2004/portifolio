import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, Trophy, Clock } from "lucide-react";
import { portfolio, type Project } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/ProjectArtwork";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolio.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolio.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project: Project | undefined = portfolio.projects.find(
    (p) => p.slug === slug
  );
  if (!project) notFound();

  const otherProjects = portfolio.projects.filter((p) => p.slug !== slug);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>cd ~/projects</span>
        </Link>

        <header className="mt-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-fg-muted">
              {project.category} · {project.year}
            </span>
            <span className="rounded-md border border-border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-fg-muted">
              {project.role}
            </span>
            {project.award && (
              <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[11px] text-amber-600 dark:text-amber-300">
                <Trophy className="h-3 w-3" />
                {project.award}
              </span>
            )}
            {project.status && (
              <span className="inline-flex items-center gap-1 rounded-md border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-accent">
                <Clock className="h-3 w-3" />
                {project.status}
              </span>
            )}
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-fg-muted sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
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
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Artwork showcase */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border-strong bg-elevated p-4 sm:p-8">
          <div className="aspect-[16/8.5] w-full">
            <ProjectArtwork artwork={project.artwork} />
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-border-line bg-elevated p-4"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                {m.label}
              </div>
              <div className="mt-1 font-mono text-lg font-medium text-accent">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Case study prose */}
        <section className="mt-10 space-y-4 text-[15.5px] leading-relaxed text-fg-muted">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
            Overview
          </h2>
          {project.longDescription.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>

        {/* Highlights */}
        <section className="mt-10">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
            Engineering Highlights
          </h2>
          <ul className="space-y-2.5 rounded-xl border border-border-line bg-elevated p-6 text-sm text-fg-muted">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Tech Stack */}
        <section className="mt-10">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border-line bg-elevated px-3 py-1.5 font-mono text-xs text-fg"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Other projects */}
        <section className="mt-16 border-t border-border-line pt-10">
          <h2 className="mb-5 font-mono text-xs uppercase tracking-widest text-fg-subtle">
            More Projects
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="group rounded-xl border border-border-line bg-elevated p-5 transition-colors hover:border-accent-border"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">{other.category}</span>
                  <ArrowUpRight className="h-4 w-4 text-fg-subtle transition-colors group-hover:text-accent" />
                </div>
                <div className="mt-2 text-lg font-semibold text-fg group-hover:text-accent">
                  {other.title}
                </div>
                <p className="mt-1 text-sm text-fg-muted">{other.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
