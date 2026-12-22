/**
 * Joins truthy class names cleanly without pulling in extra runtime packages.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Smoothly scrolls to an in-page section while honoring reduced motion preferences.
 */
export function scrollToSection(id: string): void {
  if (typeof window === "undefined") return;
  const target = document.getElementById(id);
  if (!target) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
}
