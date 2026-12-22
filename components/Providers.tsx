"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

type Theme = "dark" | "light";

interface UiPreferencesContextValue {
  theme: Theme;
  toggleTheme: () => Theme;
  setTheme: (theme: Theme) => void;
  crtEnabled: boolean;
  toggleCrt: () => boolean;
}

const UiPreferencesContext = createContext<UiPreferencesContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [crtEnabled, setCrtEnabled] = useState<boolean>(false);

  // Sync with the DOM class set by the anti-FOUC inline script in layout.tsx
  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setThemeState(isLight ? "light" : "dark");

    const storedCrt = localStorage.getItem("portfolio-crt");
    const initialCrt = storedCrt === null ? true : storedCrt === "on";
    setCrtEnabled(initialCrt);
    document.documentElement.setAttribute("data-crt", initialCrt ? "on" : "off");
  }, []);

  const applyTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(next);
    localStorage.setItem("portfolio-theme", next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback((): Theme => {
    const current: Theme = document.documentElement.classList.contains("light") ? "light" : "dark";
    const next: Theme = current === "dark" ? "light" : "dark";
    applyTheme(next);
    return next;
  }, [applyTheme]);

  const toggleCrt = useCallback((): boolean => {
    let next = false;
    setCrtEnabled((prev) => {
      next = !prev;
      document.documentElement.setAttribute("data-crt", next ? "on" : "off");
      localStorage.setItem("portfolio-crt", next ? "on" : "off");
      return next;
    });
    return next;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <UiPreferencesContext.Provider
        value={{
          theme,
          toggleTheme,
          setTheme: applyTheme,
          crtEnabled,
          toggleCrt,
        }}
      >
        {/* Subtle global CRT scanline overlay (pointer-events: none) */}
        <div className="crt-overlay" aria-hidden="true" />
        {children}
      </UiPreferencesContext.Provider>
    </MotionConfig>
  );
}

export function useUiPreferences(): UiPreferencesContextValue {
  const ctx = useContext(UiPreferencesContext);
  if (!ctx) {
    throw new Error("useUiPreferences must be used within <Providers>");
  }
  return ctx;
}
