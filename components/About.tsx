"use client";

import Link from "next/link";
import { Award, FileText, ArrowUpRight, Code2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";

export function About() {
  const cpLinks = portfolio.socials.filter((s) => s.group === "cp");

  return (
    <section id="about" className="border-t border-border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mb-12 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              01 / about
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {portfolio.about.heading}
            </h2>
          </div>
        </SectionReveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column — prose bio */}
          <SectionReveal className="space-y-5 lg:col-span-7" delay={0.05}>
            {portfolio.about.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-[15.5px] leading-relaxed text-fg-muted"
              >
                {p}
              </p>
            ))}

            {/* Highlight award strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 rounded-lg border border-accent-border bg-accent-soft px-3 py-2 font-mono text-xs text-accent">
                <Award className="h-4 w-4 shrink-0" />
                <span>3.94 / 4.0 GPA · Ranked #1 CS Dept & Cairo University</span>
              </div>
            </div>

            {/* Coursework pills */}
            <div className="pt-3">
              <h3 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                Relevant Coursework
              </h3>
              <div className="flex flex-wrap gap-2">
                {portfolio.about.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-md border border-border-line bg-elevated px-2.5 py-1 font-mono text-[11.5px] text-fg-muted"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Resume & CP actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Link
                href={portfolio.resumeRoute}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-elevated px-4 py-2.5 font-mono text-xs font-medium text-fg transition-colors hover:border-accent-border hover:text-accent"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View full resume</span>
              </Link>

              {cpLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-line bg-elevated px-3.5 py-2.5 font-mono text-xs text-fg-muted transition-colors hover:border-accent-border hover:text-accent"
                >
                  <Code2 className="h-3.5 w-3.5 text-accent" />
                  <span>{link.label}</span>
                  <span className="text-fg-subtle">({link.handle})</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </SectionReveal>

          {/* Right column — tasteful neofetch-style profile card */}
          <SectionReveal className="lg:col-span-5" delay={0.12}>
            <div
              className="overflow-hidden rounded-xl border border-border-strong bg-elevated"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center justify-between border-b border-border-line bg-subtle/60 px-4 py-2.5 font-mono text-[11px] text-fg-muted">
                <span>$ neofetch --profile</span>
                <span className="text-accent">online</span>
              </div>

              <div className="p-5 sm:p-6">
                {/* Monogram avatar */}
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-accent-soft font-mono text-xl font-semibold text-accent">
                    LE
                  </div>
                  <div>
                    <div className="text-base font-semibold text-fg">
                      {portfolio.name}
                    </div>
                    <div className="font-mono text-xs text-accent">
                      @{portfolio.username} · {portfolio.location}
                    </div>
                  </div>
                </div>

                {/* Key/value system stats */}
                <dl className="space-y-3 border-t border-border-line pt-4 font-mono text-xs">
                  {portfolio.about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <dt className="shrink-0 text-fg-subtle">{fact.label}</dt>
                      <dd className="text-right text-fg">{fact.value}</dd>
                    </div>
                  ))}
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="shrink-0 text-fg-subtle">Timezone</dt>
                    <dd className="text-right text-fg">{portfolio.timezone}</dd>
                  </div>
                </dl>

                {/* Terminal palette swatches */}
                <div className="mt-5 flex items-center gap-1.5 border-t border-border-line pt-4" aria-hidden="true">
                  <span className="h-3 w-6 rounded-sm bg-fg/80" />
                  <span className="h-3 w-6 rounded-sm bg-fg-muted/70" />
                  <span className="h-3 w-6 rounded-sm bg-accent" />
                  <span className="h-3 w-6 rounded-sm bg-accent/60" />
                  <span className="h-3 w-6 rounded-sm bg-amber-400/80" />
                  <span className="h-3 w-6 rounded-sm bg-border-strong" />
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Technical Stack grid */}
        <SectionReveal className="mt-16" delay={0.1}>
          <div className="mb-6 flex items-baseline justify-between border-b border-border-line pb-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-fg-muted">
              Tech Stack
            </h3>
            <span className="font-mono text-[11px] text-fg-subtle">
              run `skills` in terminal
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border-line bg-elevated p-5 transition-colors hover:border-border-strong"
              >
                <h4 className="mb-3 font-mono text-xs font-medium text-accent">
                  {group.category}
                </h4>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border-line bg-subtle/60 px-2 py-0.5 font-mono text-[11.5px] text-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
