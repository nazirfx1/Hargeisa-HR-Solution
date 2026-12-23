"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { en, so, LANG_STORAGE_KEY, type Lang } from "@/content/i18n";

type Dict = typeof en;

const dictionaries: Record<Lang, Dict> = { en, so };

interface SiteState {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const SiteContext = createContext<SiteState | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    queueMicrotask(() => {
      const storedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (storedLang === "so" || storedLang === "en") {
        setLangState(storedLang);
        document.documentElement.lang = storedLang;
      }
    });
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(LANG_STORAGE_KEY, l);
    document.documentElement.lang = l === "so" ? "so" : "en";
  }, []);

  return (
    <SiteContext.Provider
      value={{ lang, setLang, t: dictionaries[lang] }}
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
