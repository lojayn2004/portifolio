"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw, CornerDownLeft } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import {
  executeCommand,
  getAutocompleteSuggestions,
  getWelcomeBanner,
  type TerminalLine,
  type TerminalSegment,
} from "@/lib/terminal-commands";
import { useUiPreferences } from "./Providers";
import { cn, scrollToSection } from "@/lib/utils";

interface HistoryEntry {
  id: number;
  kind: "command" | "output";
  cwd?: string;
  command?: string;
  lines?: TerminalLine[];
  /** Number of lines currently revealed (drives smooth typewriter animation) */
  revealedLines?: number;
  /** Number of characters revealed inside the active last line */
  activeChars?: number;
}

const QUICK_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "experience",
  "contact",
  "resume",
  "theme",
];

function getLineLength(line: TerminalLine): number {
  return line.segments.reduce((acc, seg) => acc + seg.text.length, 0);
}

function segmentClass(tone: TerminalSegment["tone"], bold?: boolean): string {
  const base = bold ? "font-semibold " : "";
  switch (tone) {
    case "accent":
      return `${base}text-accent`;
    case "warn":
      return `${base}text-[var(--warn)]`;
    case "danger":
      return `${base}text-[var(--danger)]`;
    case "muted":
      return `${base}text-fg-muted`;
    case "heading":
      return `${base}font-semibold text-fg`;
    default:
      return `${base}text-fg`;
  }
}

export function Terminal() {
  const { theme, toggleTheme, setTheme, crtEnabled, toggleCrt } = useUiPreferences();

  const [entries, setEntries] = useState<HistoryEntry[]>(() => [
    {
      id: 0,
      kind: "output",
      lines: getWelcomeBanner(),
      revealedLines: 2,
      activeChars: 999,
    },
  ]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState("~");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isTyping, setIsTyping] = useState(false);

  const nextIdRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<number | null>(null);

  const scrollOutputToBottom = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollOutputToBottom();
  }, [entries, scrollOutputToBottom]);

  // Allow navbar / footer hint to focus the terminal smoothly
  useEffect(() => {
    const onFocusEvent = () => {
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("terminal:focus", onFocusEvent);
    return () => window.removeEventListener("terminal:focus", onFocusEvent);
  }, []);

  // Cleanup any active typewriter interval on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearInterval(typingTimerRef.current);
      }
    };
  }, []);

  const stopTypingImmediately = useCallback(() => {
    if (typingTimerRef.current !== null) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    setIsTyping(false);
    setEntries((prev) =>
      prev.map((e) =>
        e.kind === "output" && e.lines
          ? { ...e, revealedLines: e.lines.length, activeChars: 9999 }
          : e
      )
    );
  }, []);

  const appendTypedOutput = useCallback(
    (lines: TerminalLine[], skipTypewriter?: boolean) => {
      if (lines.length === 0) return;

      const entryId = nextIdRef.current++;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (skipTypewriter || prefersReduced) {
        setEntries((prev) => [
          ...prev,
          {
            id: entryId,
            kind: "output",
            lines,
            revealedLines: lines.length,
            activeChars: 9999,
          },
        ]);
        return;
      }

      if (typingTimerRef.current !== null) {
        window.clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }

      // Snap any prior unfinished output to complete first
      setEntries((prev) => [
        ...prev.map((e) =>
          e.kind === "output" && e.lines
            ? { ...e, revealedLines: e.lines.length, activeChars: 9999 }
            : e
        ),
        {
          id: entryId,
          kind: "output",
          lines,
          revealedLines: 1,
          activeChars: 0,
        },
      ]);

      setIsTyping(true);
      let lineIdx = 0;
      let charIdx = 0;
      // Adaptive step size so long outputs stay snappy (< ~700ms total)
      const totalChars = lines.reduce((sum, l) => sum + getLineLength(l), 0);
      const charsPerTick = Math.max(4, Math.ceil(totalChars / 32));

      typingTimerRef.current = window.setInterval(() => {
        const currentLineLen = getLineLength(lines[lineIdx] ?? { segments: [] });
        charIdx += charsPerTick;

        if (charIdx >= currentLineLen) {
          lineIdx += 1;
          charIdx = 0;
        }

        if (lineIdx >= lines.length) {
          if (typingTimerRef.current !== null) {
            window.clearInterval(typingTimerRef.current);
            typingTimerRef.current = null;
          }
          setIsTyping(false);
          setEntries((prev) =>
            prev.map((e) =>
              e.id === entryId
                ? { ...e, revealedLines: lines.length, activeChars: 9999 }
                : e
            )
          );
          return;
        }

        const rLines = lineIdx + 1;
        const rChars = charIdx;
        setEntries((prev) =>
          prev.map((e) =>
            e.id === entryId
              ? { ...e, revealedLines: rLines, activeChars: rChars }
              : e
          )
        );
      }, 18);
    },
    []
  );

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (isTyping) {
        stopTypingImmediately();
      }

      const cmdEntryId = nextIdRef.current++;
      setEntries((prev) => [
        ...prev,
        {
          id: cmdEntryId,
          kind: "command",
          cwd,
          command: trimmed,
        },
      ]);

      if (trimmed) {
        setCmdHistory((prev) => [trimmed, ...prev.slice(0, 49)]);
      }
      setHistoryIndex(-1);
      setInput("");

      const result = executeCommand(trimmed, {
        cwd,
        setCwd,
        theme,
        crtEnabled,
        toggleTheme,
        setTheme,
        toggleCrt,
        scrollTo: scrollToSection,
        openResume: () => {
          window.open(portfolio.resumeRoute, "_blank", "noopener,noreferrer");
        },
        clear: () => {
          setEntries([]);
        },
      });

      if (result.clear) {
        return;
      }

      appendTypedOutput(result.lines, result.skipTypewriter);
    },
    [
      appendTypedOutput,
      crtEnabled,
      cwd,
      isTyping,
      setTheme,
      stopTypingImmediately,
      theme,
      toggleCrt,
      toggleTheme,
    ]
  );

  const handleClear = () => {
    stopTypingImmediately();
    setEntries([
      {
        id: nextIdRef.current++,
        kind: "output",
        lines: getWelcomeBanner(),
        revealedLines: 2,
        activeChars: 9999,
      },
    ]);
    inputRef.current?.focus({ preventScroll: true });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInput(cmdHistory[nextIndex] ?? "");
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setInput(cmdHistory[nextIndex] ?? "");
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const suggestions = getAutocompleteSuggestions(input, cwd);
      if (suggestions.length === 1) {
        setInput(suggestions[0]);
      } else if (suggestions.length > 1) {
        // Complete common prefix if longer than current input
        const first = suggestions[0];
        let common = first;
        for (const s of suggestions.slice(1)) {
          while (!s.startsWith(common) && common.length > 0) {
            common = common.slice(0, -1);
          }
        }
        if (common.length > input.trimStart().length) {
          setInput(common);
        } else {
          setEntries((prev) => [
            ...prev,
            {
              id: nextIdRef.current++,
              kind: "command",
              cwd,
              command: input,
            },
            {
              id: nextIdRef.current++,
              kind: "output",
              lines: [
                {
                  segments: suggestions.flatMap((s, i) => [
                    { text: s, tone: "accent" as const },
                    ...(i < suggestions.length - 1 ? [{ text: "   " }] : []),
                  ]),
                },
              ],
              revealedLines: 1,
              activeChars: 9999,
            },
          ]);
        }
      }
      return;
    }

    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  const renderSegment = (seg: TerminalSegment, visibleText: string, key: number) => {
    if (!visibleText) return null;
    const cls = segmentClass(seg.tone, seg.bold);

    if (seg.action?.type === "scroll") {
      const target = seg.action.target;
      return (
        <button
          key={key}
          type="button"
          onClick={(ev) => {
            ev.stopPropagation();
            scrollToSection(target);
          }}
          className={cn(cls, "underline decoration-accent/50 underline-offset-4 hover:decoration-accent")}
        >
          {visibleText}
        </button>
      );
    }

    if (seg.href) {
      if (seg.external || seg.download || seg.href.startsWith("mailto:") || seg.href.startsWith("tel:")) {
        return (
          <a
            key={key}
            href={seg.href}
            target={seg.external ? "_blank" : undefined}
            rel={seg.external ? "noopener noreferrer" : undefined}
            download={seg.download}
            onClick={(ev) => ev.stopPropagation()}
            className={cn(cls, "underline decoration-accent/50 underline-offset-4 hover:decoration-accent")}
          >
            {visibleText}
          </a>
        );
      }

      return (
        <Link
          key={key}
          href={seg.href}
          onClick={(ev) => ev.stopPropagation()}
          className={cn(cls, "underline decoration-accent/50 underline-offset-4 hover:decoration-accent")}
        >
          {visibleText}
        </Link>
      );
    }

    return (
      <span key={key} className={cls}>
        {visibleText}
      </span>
    );
  };

  const renderLine = (line: TerminalLine, charLimit: number, lineKey: number) => {
    let remaining = charLimit;
    return (
      <div key={lineKey} className="min-h-[1.35rem] whitespace-pre-wrap break-words leading-relaxed">
        {line.segments.map((seg, segIdx) => {
          if (remaining <= 0) return null;
          const visible = seg.text.slice(0, remaining);
          remaining -= seg.text.length;
          return renderSegment(seg, visible, segIdx);
        })}
      </div>
    );
  };

  return (
    <div
      className="terminal-crt-glow flex w-full flex-col overflow-hidden rounded-xl border border-border-strong bg-[var(--bg-terminal)] transition-shadow duration-300"
      style={{ boxShadow: "var(--shadow-terminal)" }}
    >
      {/* Window chrome header */}
      <div className="flex items-center justify-between border-b border-border-line bg-[var(--bg-terminal-header)] px-4 py-2.5">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-fg-subtle/35 transition-colors hover:bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg-subtle/35 transition-colors hover:bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg-subtle/35 transition-colors hover:bg-emerald-400/80" />
        </div>

        <div className="truncate px-2 font-mono text-[11px] text-fg-muted">
          {portfolio.prompt.user}@{portfolio.prompt.host}: <span className="text-accent">{cwd}</span>
        </div>

        <button
          type="button"
          onClick={handleClear}
          title="Reset terminal"
          aria-label="Clear and reset terminal"
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[11px] text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
        >
          <RotateCcw className="h-3 w-3" />
          <span className="hidden sm:inline">reset</span>
        </button>
      </div>

      {/* Scrollable terminal output */}
      <div
        ref={scrollContainerRef}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        role="region"
        aria-label="Interactive portfolio terminal"
        className="terminal-scroll h-[280px] overflow-y-auto px-4 py-4 font-mono text-[12.5px] sm:h-[315px] sm:px-5 sm:text-[13px]"
      >
        <div className="space-y-2.5" aria-live="polite" aria-relevant="additions">
          {entries.map((entry) => {
            if (entry.kind === "command") {
              return (
                <div key={entry.id} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="select-none text-accent">
                    {portfolio.prompt.user}@{portfolio.prompt.host}
                  </span>
                  <span className="select-none text-fg-subtle">{entry.cwd ?? "~"}</span>
                  <span className="select-none text-fg-muted">{portfolio.prompt.symbol}</span>
                  <span className="text-fg">{entry.command}</span>
                </div>
              );
            }

            const lines = entry.lines ?? [];
            const revealed = entry.revealedLines ?? lines.length;
            const visibleLines = lines.slice(0, revealed);

            return (
              <div key={entry.id} className="space-y-0.5 pl-0">
                {visibleLines.map((line, i) => {
                  const isLastVisible = i === visibleLines.length - 1;
                  const limit = isLastVisible ? (entry.activeChars ?? 9999) : 9999;
                  return renderLine(line, limit, i);
                })}
              </div>
            );
          })}
        </div>

        {/* Active interactive prompt */}
        <div className="mt-3 flex items-center gap-2">
          <label htmlFor="terminal-command-input" className="flex shrink-0 items-center gap-1.5 select-none">
            <span className="text-accent">{portfolio.prompt.symbol}</span>
            <span className="hidden text-fg-subtle sm:inline">{cwd}</span>
          </label>

          <div className="relative flex min-w-0 flex-1 items-center">
            {/* Mirror span to position the classic block cursor cleanly after typed text */}
            <span className="invisible whitespace-pre font-mono" aria-hidden="true">
              {input}
            </span>
            <span
              className="cursor-blink pointer-events-none inline-block h-[1.05em] w-[0.52em] shrink-0 bg-accent align-middle"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="terminal-command-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder={input.length === 0 ? "type `help` and press Enter..." : ""}
              aria-label="Terminal command input"
              className="absolute inset-0 h-full w-full bg-transparent font-mono text-fg caret-transparent outline-none placeholder:text-fg-subtle/70"
            />
          </div>

          <button
            type="button"
            onClick={() => runCommand(input)}
            aria-label="Run command"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-subtle transition-colors hover:bg-subtle hover:text-accent sm:hidden"
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Quick command chips footer */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-border-line bg-[var(--bg-terminal-header)]/70 px-3 py-2 sm:px-4">
        <span className="shrink-0 pr-1 font-mono text-[10.5px] uppercase tracking-wider text-fg-subtle">
          try:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="shrink-0 rounded border border-border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-fg-muted transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
