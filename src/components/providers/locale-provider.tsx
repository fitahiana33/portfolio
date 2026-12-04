"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { defaultLocale } from "@/config/i18n";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n";

const STORAGE_KEY = "portfolio-locale";
const localeListeners = new Set<() => void>();

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dictionary: Dictionary;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value === "fr" || value === "en";
}

function subscribeToLocale(listener: () => void) {
  localeListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    localeListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getClientLocale(): Locale {
  const savedLocale = window.localStorage.getItem(STORAGE_KEY);
  return isLocale(savedLocale) ? savedLocale : defaultLocale;
}

function getServerLocale(): Locale {
  return defaultLocale;
}

function changeLocale(locale: Locale) {
  window.localStorage.setItem(STORAGE_KEY, locale);
  localeListeners.forEach((listener) => listener());
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribeToLocale, getClientLocale, getServerLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale: changeLocale, dictionary: getDictionary(locale) }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
