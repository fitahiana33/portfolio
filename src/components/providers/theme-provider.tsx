"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/components/providers/locale-provider";

export type ThemeChoice = "light" | "dark" | "system";

type ThemeContextValue = {
  theme: ThemeChoice;
  setTheme: (theme: ThemeChoice) => void;
};

const STORAGE_KEY = "theme";
const ThemeContext = createContext<ThemeContextValue | null>(null);
const themeListeners = new Set<() => void>();

function parseTheme(value: string | null): ThemeChoice {
  return value === "light" || value === "dark" ? value : "system";
}

function applyTheme(theme: ThemeChoice, prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches) {
  const dark = theme === "dark" || (theme === "system" && prefersDark);
  const root = document.documentElement;
  const style = document.createElement("style");
  style.appendChild(document.createTextNode("*,*::before,*::after{transition:none!important}"));
  document.head.appendChild(style);
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  void window.getComputedStyle(style).opacity;
  requestAnimationFrame(() => requestAnimationFrame(() => style.remove()));
}

function getStoredTheme(): ThemeChoice {
  return parseTheme(window.localStorage.getItem(STORAGE_KEY));
}

function getServerTheme(): ThemeChoice {
  return "system";
}

function subscribeToTheme(listener: () => void) {
  themeListeners.add(listener);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handleSystemChange = (event: MediaQueryListEvent) => {
    if (getStoredTheme() === "system") applyTheme("system", event.matches);
    listener();
  };
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    const nextTheme = parseTheme(event.newValue);
    applyTheme(nextTheme);
    listener();
  };

  media.addEventListener("change", handleSystemChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    themeListeners.delete(listener);
    media.removeEventListener("change", handleSystemChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function usePortfolioTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("usePortfolioTheme must be used within ThemeProvider");
  return context;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, getStoredTheme, getServerTheme);

  const setTheme = useCallback((nextTheme: ThemeChoice) => {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
    themeListeners.forEach((listener) => listener());
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}><LocaleProvider>{children}</LocaleProvider></ThemeContext.Provider>;
}
