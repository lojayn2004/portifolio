import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Mail, Phone, Github, Linkedin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${portfolio.name} — ${portfolio.role}`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Toolbar */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>cd ~</span>
          </Link>

          <div className="flex items-center gap-2">
            <PrintResumeButton />
            <a
              href={portfolio.resumePath}
              download="Lojayn_Elkashif_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 font-mono text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Printable resume sheet */}
        <article className="space-y-7 rounded-2xl border border-border-strong bg-elevated p-6 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
          <header className="border-b border-border-line pb-5 print:border-neutral-300">
            <h1 className="text-3xl font-semibold tracking-tight text-fg print:text-black">
              {portfolio.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-accent print:text-neutral-700">
              {portfolio.role} · {portfolio.roleSubtitle}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-fg-muted print:text-neutral-700">
              <a href={`mailto:${portfolio.email}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                <Mail className="h-3.5 w-3.5" />
                {portfolio.email}
              </a>
              <a href={`tel:${portfolio.phone}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                <Phone className="h-3.5 w-3.5" />
                {portfolio.phone}
              </a>
              <a
                href="https://www.linkedin.com/in/lojayn-elkashif-4b3200312/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent"
              >
                <Linkedin className="h-3.5 w-3.5" />
                linkedin.com/in/lojayn-elkashif
              </a>
              <a
                href="https://github.com/lojayn2004"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                github.com/lojayn2004
              </a>
            </div>
          </header>

          {/* Summary */}
          <section>
            <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-900">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-fg-muted print:text-neutral-800">
              Full-stack developer with practical experience in React, C#, and .NET. Experienced in building full-stack applications with modern frameworks and integrating AI-powered workflows. Combines a solid academic background (3.94 GPA, Ranked 1st in CS Department and across Cairo University) with hands-on experience designing REST APIs. Passionate about writing clean, maintainable code and solving complex problems.
            </p>
          </section>

          {/* Education */}
          <section>
            <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-900">
              Education
            </h2>
            {portfolio.experience
              .filter((item) => item.type === "education")
              .map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-sm font-semibold text-fg print:text-black">
                      {edu.organization}
                    </h3>
                    <span className="font-mono text-xs text-fg-subtle print:text-neutral-600">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-fg-muted print:text-neutral-800">
                    GPA: 3.94/4.0 — Ranked 1st in the CS Department and 1st across Cairo University
                  </p>
                  <p className="text-xs text-fg-muted print:text-neutral-700">
                    <strong className="text-fg print:text-black">Relevant Coursework:</strong>{" "}
                    {portfolio.about.coursework.join(", ")}
                  </p>
                </div>
              ))}
          </section>

          {/* Experience */}
          <section>
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-900">
              Experience
            </h2>
            <div className="space-y-4">
              {portfolio.experience
                .filter((item) => item.type === "work")
                .map((job) => (
                  <div key={job.id}>
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="text-sm font-semibold text-fg print:text-black">
                        {job.role} — {job.organization}
                      </h3>
                      <span className="font-mono text-xs text-fg-subtle print:text-neutral-600">
                        {job.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-fg-muted print:text-neutral-800">
                      {job.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                    <p className="mt-1 font-mono text-[11px] text-fg-subtle print:text-neutral-600">
                      Technologies: {job.tech.join(", ")}
                    </p>
                  </div>
                ))}
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-900">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-sm text-fg-muted print:text-neutral-800">
              {portfolio.skills.map((group) => (
                <p key={group.category}>
                  <strong className="text-fg print:text-black">{group.category}:</strong>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-900">
              Projects
            </h2>
            <div className="space-y-4">
              {portfolio.projects.map((p) => (
                <div key={p.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-fg print:text-black">
                      {p.title}
                      {p.status ? ` (${p.status})` : ""}
                      <span className="font-normal text-fg-muted print:text-neutral-700">
                        {" "}— {p.tagline}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-fg-subtle print:text-neutral-600">
                      {p.year}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-fg-muted print:text-neutral-800">
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                  <p className="mt-1 font-mono text-[11px] text-fg-subtle print:text-neutral-600">
                    Tech Stack: {p.tech.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
