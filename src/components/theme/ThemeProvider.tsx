"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { divisions, isDivisionId } from "@/data/divisions";
import type { Division, ThemeId } from "@/types";

const THEME_STORAGE_KEY = "nexora-active-theme";
const THEME_EVENT = "nexora-theme-change";

interface ThemeContextValue {
  theme: ThemeId;
  activeDivision: Division | null;
  setTheme: (theme: ThemeId) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getStoredThemeSnapshot(): ThemeId {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && (saved === "mission-control" || isDivisionId(saved))) {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return "mission-control";
}

function getServerThemeSnapshot(): ThemeId {
  return "mission-control";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const storedTheme = useSyncExternalStore(
    subscribeTheme,
    getStoredThemeSnapshot,
    getServerThemeSnapshot
  );

  const routeTheme = useMemo<ThemeId | null>(() => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments[0] === "divisions" && segments[1] && isDivisionId(segments[1])) {
      return segments[1];
    }
    return null;
  }, [pathname]);

  const theme: ThemeId = routeTheme ?? storedTheme;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeId) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      // Ignore storage errors
    }
    document.documentElement.setAttribute("data-theme", nextTheme);
  }, []);

  const resetTheme = useCallback(() => {
    setTheme("mission-control");
  }, [setTheme]);

  const activeDivision = useMemo(
    () => divisions.find((division) => division.id === theme) ?? null,
    [theme]
  );

  const value = useMemo(
    () => ({
      theme,
      activeDivision,
      setTheme,
      resetTheme,
    }),
    [theme, activeDivision, setTheme, resetTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useNexoraTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useNexoraTheme must be used within a ThemeProvider");
  }
  return context;
}
