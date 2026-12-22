"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Moon, Sun, Monitor, Menu, X, Terminal as TerminalIcon } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useUiPreferences } from "./Providers";
import { cn, scrollToSection } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { theme, toggleTheme, crtEnabled, toggleCrt } = useUiPreferences();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const ids = ["home", ...NAV_ITEMS.map((i) => i.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  const handleTerminalShortcut = () => {
    setMobileOpen(false);
    scrollToSection("home");
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("terminal:focus"));
    }, 320);
  };

  return (
    <header
      className={cn(
        "no-print fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border-line bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {/* Top scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-accent"
        aria-hidden="true"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand prompt mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="group flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-fg transition-colors hover:text-accent"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-elevated text-accent transition-colors group-hover:border-accent-border group-hover:bg-accent-soft">
            {">_"}
          </span>
          <span className="hidden sm:inline">
            ~/{portfolio.username}
          </span>
          <span className="cursor-blink text-accent" aria-hidden="true">
            █
          </span>
        </a>

        {/* Desktop navigation links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={cn(
                  "relative rounded-md px-3 py-1.5 font-mono text-xs transition-colors",
                  isActive
                    ? "text-accent"
                    : "text-fg-muted hover:text-fg"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md border border-accent-border bg-accent-soft"
                  />
                )}
                <span className="text-fg-subtle">./</span>
                {item.label.toLowerCase()}
              </a>
            );
          })}
        </div>

        {/* Utility controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleTerminalShortcut}
            title="Focus terminal"
            aria-label="Focus interactive terminal"
            className="hidden items-center gap-1.5 rounded-md border border-border-line bg-elevated px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-accent-border hover:text-accent sm:inline-flex"
          >
            <TerminalIcon className="h-3.5 w-3.5" />
            <span>help</span>
          </button>

          <button
            type="button"
            onClick={toggleCrt}
            aria-pressed={crtEnabled}
            aria-label={crtEnabled ? "Disable CRT scanlines" : "Enable CRT scanlines"}
            title={`CRT scanlines: ${crtEnabled ? "ON" : "OFF"}`}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors",
              crtEnabled
                ? "border-accent-border bg-accent-soft text-accent"
                : "border-border-line bg-elevated text-fg-muted hover:border-border-strong hover:text-fg"
            )}
          >
            <Monitor className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-line bg-elevated text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <Link
            href={portfolio.resumeRoute}
            className="hidden rounded-md border border-border-strong bg-subtle px-3 py-1.5 font-mono text-xs text-fg transition-colors hover:border-accent-border hover:text-accent lg:inline-flex"
          >
            resume
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-line bg-elevated text-fg-muted transition-colors hover:text-fg md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-border-line bg-bg/95 backdrop-blur-lg md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 font-mono text-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={cn(
                      "rounded-md px-3 py-2.5 transition-colors",
                      isActive
                        ? "border border-accent-border bg-accent-soft text-accent"
                        : "text-fg-muted hover:bg-subtle hover:text-fg"
                    )}
                  >
                    <span className="text-fg-subtle">./</span>
                    {item.label.toLowerCase()}
                  </a>
                );
              })}
              <Link
                href={portfolio.resumeRoute}
                onClick={() => setMobileOpen(false)}
                className="mt-1 rounded-md border border-border-strong bg-elevated px-3 py-2.5 text-center text-xs text-fg transition-colors hover:border-accent-border hover:text-accent"
              >
                view resume.pdf ↗
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
