"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  en,
  so,
  LANG_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type Lang,
} from "@/content/i18n";

type Dict = typeof en;

const dictionaries: Record<Lang, Dict> = { en, so };

interface SiteState {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const SiteContext = createContext<SiteState | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Deferred so setState doesn't run synchronously inside the effect body.
    queueMicrotask(() => {
      const storedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (storedLang === "so" || storedLang === "en") setLangState(storedLang);
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      setTheme(
        storedTheme === "dark" || (!storedTheme && prefersDark)
          ? "dark"
          : "light",
      );
      setMounted(true);
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (mounted) localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme, mounted]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(LANG_STORAGE_KEY, l);
    document.documentElement.lang = l === "so" ? "so" : "en";
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return (
    <SiteContext.Provider
      value={{ lang, setLang, t: dictionaries[lang], theme, toggleTheme }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteState {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <Providers>");
  return ctx;
}
