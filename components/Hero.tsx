"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Github, Linkedin, Mail, Code2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Terminal } from "./Terminal";
import { scrollToSection } from "@/lib/utils";

function useRotatingTyping(lines: readonly string[]): string {
  const [text, setText] = useState(lines[0] ?? "");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || lines.length === 0) {
      setText(lines[0] ?? "");
      return;
    }

    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeoutId: number;

    const tick = () => {
      const current = lines[lineIdx];
      if (!deleting) {
        charIdx += 1;
        setText(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 2100);
          return;
        }
        timeoutId = window.setTimeout(tick, 34);
      } else {
        charIdx -= 1;
        setText(current.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % lines.length;
          timeoutId = window.setTimeout(tick, 300);
          return;
        }
        timeoutId = window.setTimeout(tick, 18);
      }
    };

    setText("");
    timeoutId = window.setTimeout(tick, 280);
    return () => window.clearTimeout(timeoutId);
  }, [lines]);

  return text;
}

export function Hero() {
  const typedLine = useRotatingTyping(portfolio.welcomeLines);
  const socialLinks = portfolio.socials.filter((s) => s.group === "social");
  const cpLinks = portfolio.socials.filter((s) => s.group === "cp");

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle ambient background grid & radial glow */}
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 opacity-40 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_18%,#000_25%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column — Identity, tagline, CTAs, socials */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11.5px] text-accent"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{portfolio.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
            >
              {portfolio.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-mono text-sm font-medium text-accent sm:text-[15px]"
            >
              {portfolio.role}
              <span className="text-fg-subtle"> · </span>
              <span className="text-fg-muted">{portfolio.roleSubtitle}</span>
            </motion.p>

            {/* Animated typing welcome line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-5 flex min-h-[2.75rem] items-start gap-2 font-mono text-xs text-fg-muted sm:text-[13px]"
              aria-live="off"
            >
              <span className="select-none text-accent">{">"}</span>
              <span>
                {typedLine}
                <span className="cursor-blink ml-0.5 inline-block h-[1em] w-[0.45em] translate-y-[0.12em] bg-accent" />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-lg text-[15px] leading-relaxed text-fg-muted"
            >
              {portfolio.heroBio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-mono text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover sm:text-[13px]"
              >
                <span>View projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <Link
                href={portfolio.resumeRoute}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-elevated px-4 py-2.5 font-mono text-xs font-medium text-fg transition-colors hover:border-accent-border hover:text-accent sm:text-[13px]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </Link>
            </motion.div>

            {/* Social & CP links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border-line pt-5"
            >
              {socialLinks.map((link) => {
                const Icon =
                  link.icon === "github"
                    ? Github
                    : link.icon === "linkedin"
                      ? Linkedin
                      : Mail;
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target={link.icon === "mail" ? undefined : "_blank"}
                    rel={link.icon === "mail" ? undefined : "noopener noreferrer"}
                    aria-label={link.label}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </a>
                );
              })}

              <span className="hidden h-3 w-px bg-border-strong sm:inline-block" aria-hidden="true" />

              {cpLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle transition-colors hover:text-accent"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right column — Embedded Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <Terminal />
            <p className="mt-3 text-right font-mono text-[11px] text-fg-subtle">
              ↑/↓ history · Tab autocomplete · Ctrl+L clear · works offline
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
