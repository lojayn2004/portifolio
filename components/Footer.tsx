"use client";

import { ArrowUp, Terminal as TerminalIcon } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";

export function Footer() {
  const handleFocusTerminal = () => {
    scrollToSection("home");
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("terminal:focus"));
    }, 320);
  };

  return (
    <footer className="no-print border-t border-border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center font-mono text-xs text-fg-muted sm:text-left">
          <span>© {new Date().getFullYear()} {portfolio.name}</span>
          <span className="mx-2 text-fg-subtle">·</span>
          <span className="text-fg-subtle">Built with Next.js, TypeScript & Framer Motion</span>
        </div>

        {/* Mini terminal hint */}
        <button
          type="button"
          onClick={handleFocusTerminal}
          className="inline-flex items-center gap-2 rounded-full border border-border-line bg-elevated px-3 py-1.5 font-mono text-[11.5px] text-fg-muted transition-colors hover:border-accent-border hover:text-accent"
        >
          <TerminalIcon className="h-3 w-3 text-accent" />
          <span>
            psst — try typing <span className="text-accent">help</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-line bg-elevated px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>top</span>
        </button>
      </div>
    </footer>
  );
}
