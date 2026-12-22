import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 text-center text-fg">
      <div className="w-full max-w-md rounded-2xl border border-border-strong bg-elevated p-8 font-mono">
        <p className="text-xs text-fg-subtle">
          <span className="text-accent">$</span> cd /unknown-route
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-accent">
          404
        </h1>
        <p className="mt-3 text-sm text-fg-muted">
          No such file or directory. That page doesn&apos;t exist in this portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to ~</span>
        </Link>
      </div>
    </div>
  );
}
