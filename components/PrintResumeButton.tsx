"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-elevated px-3.5 py-2 font-mono text-xs text-fg transition-colors hover:border-accent-border hover:text-accent"
    >
      <Printer className="h-3.5 w-3.5" />
      <span>Print</span>
    </button>
  );
}
