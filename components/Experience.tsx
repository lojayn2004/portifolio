"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mb-12 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              03 / experience
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Experience & Education
            </h2>
            <p className="mt-1 max-w-xl text-sm text-fg-muted sm:text-[15px]">
              Hands-on internships building REST APIs and ML pipelines alongside top-ranked computer science studies.
            </p>
          </div>
        </SectionReveal>

        <div className="relative ml-2 border-l border-border-strong pl-6 sm:ml-4 sm:pl-9">
          <div className="space-y-10">
            {portfolio.experience.map((item, idx) => {
              const Icon = item.type === "work" ? Briefcase : GraduationCap;
              return (
                <SectionReveal key={item.id} delay={idx * 0.08}>
                  <div className="relative">
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-accent-border bg-bg text-accent sm:-left-[49px] sm:h-7 sm:w-7"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>

                    <div
                      className="rounded-xl border border-border-line bg-elevated p-5 transition-colors hover:border-border-strong sm:p-6"
                      style={{ boxShadow: "var(--shadow-card)" }}
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <div>
                          <span className="font-mono text-[10.5px] uppercase tracking-wider text-accent">
                            {item.type === "work" ? "experience" : "education"}
                          </span>
                          <h3 className="mt-1 text-lg font-semibold tracking-tight text-fg">
                            {item.role}
                          </h3>
                          <p className="text-sm text-fg-muted">
                            {item.organization} · {item.location}
                          </p>
                        </div>

                        <span className="shrink-0 self-start rounded-md border border-border-line bg-subtle/70 px-2.5 py-1 font-mono text-[11px] text-fg-muted">
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                        {item.summary}
                      </p>

                      <ul className="mt-3.5 space-y-1.5 text-sm text-fg-muted">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-border-line bg-subtle/50 px-2 py-0.5 font-mono text-[10.5px] text-fg-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
