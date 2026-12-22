"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Mail,
  Phone,
  Send,
  Github,
  Linkedin,
  Code2,
  ArrowUpRight,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${portfolio.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorText("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorText("Please enter a valid email address.");
      return;
    }

    setErrorText("");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi ${portfolio.firstName},\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="border-t border-border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mb-12 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              04 / contact
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Let&apos;s build something solid.
            </h2>
            <p className="mt-1 max-w-xl text-sm text-fg-muted sm:text-[15px]">
              I&apos;m currently open to Backend and Full-Stack opportunities. Feel free to reach out about roles, collaborations, or interesting engineering problems.
            </p>
          </div>
        </SectionReveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct contact details */}
          <SectionReveal className="space-y-4 lg:col-span-5" delay={0.05}>
            <div className="rounded-xl border border-border-line bg-elevated p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                Email
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${portfolio.email}`}
                  className="inline-flex min-w-0 items-center gap-2 font-mono text-sm text-fg transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate">{portfolio.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border-line bg-subtle/70 px-2.5 py-1 font-mono text-[11px] text-fg-muted transition-colors hover:border-accent-border hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-accent" />
                      <span className="text-accent">copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-border-line bg-elevated p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                Phone
              </div>
              <a
                href={`tel:${portfolio.phone}`}
                className="mt-2 inline-flex items-center gap-2 font-mono text-sm text-fg transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" />
                <span>{portfolio.phone}</span>
              </a>
            </div>

            <div className="rounded-xl border border-border-line bg-elevated p-5">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                Elsewhere on the web
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {portfolio.socials
                  .filter((s) => s.icon !== "mail")
                  .map((s) => {
                    const Icon =
                      s.icon === "github"
                        ? Github
                        : s.icon === "linkedin"
                          ? Linkedin
                          : Code2;
                    return (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-lg border border-border-line bg-subtle/50 px-3 py-2.5 font-mono text-xs text-fg transition-colors hover:border-accent-border hover:bg-accent-soft"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 text-accent" />
                          <span>{s.label}</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </a>
                    );
                  })}
              </div>
            </div>
          </SectionReveal>

          {/* Contact form with mailto handoff */}
          <SectionReveal className="lg:col-span-7" delay={0.12}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-border-strong bg-elevated p-6 sm:p-7"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="mb-5 flex items-center justify-between border-b border-border-line pb-3 font-mono text-[11.5px] text-fg-muted">
                <span>$ send-message --to lojayn</span>
                <span className="text-fg-subtle">opens mail client</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-fg-subtle"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border border-border-line bg-bg px-3.5 py-2.5 text-sm text-fg transition-colors placeholder:text-fg-subtle/60 focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-fg-subtle"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border border-border-line bg-bg px-3.5 py-2.5 text-sm text-fg transition-colors placeholder:text-fg-subtle/60 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-fg-subtle"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea..."
                  className="w-full resize-y rounded-lg border border-border-line bg-bg px-3.5 py-2.5 text-sm text-fg transition-colors placeholder:text-fg-subtle/60 focus:border-accent focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p role="alert" className="mt-3 font-mono text-xs text-[var(--danger)]">
                  {errorText}
                </p>
              )}

              {status === "sent" && (
                <p role="status" className="mt-3 font-mono text-xs text-accent">
                  ✓ Ready — your email client should open with the drafted message. Or write directly to{" "}
                  <a href={`mailto:${portfolio.email}`} className="underline">
                    {portfolio.email}
                  </a>
                  .
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-mono text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send message</span>
                </button>

                <span className="font-mono text-[11px] text-fg-subtle">
                  Usually replies within 24h
                </span>
              </div>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
