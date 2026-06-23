import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dict, type Lang, type DictKey } from "./dict";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: DictKey) => string;
};

const LangContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "marenostro.lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === "es" || saved === "en") {
        setLangState(saved);
        if (typeof document !== "undefined") document.documentElement.lang = saved;
      } else {
        if (typeof document !== "undefined") document.documentElement.lang = "en";
      }
    } catch {
      if (typeof document !== "undefined") document.documentElement.lang = "en";
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* noop */
    }
    if (typeof document !== "undefined") document.documentElement.lang = l;
  };

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (k) => dict[lang][k] ?? dict.es[k] ?? k,
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

/** Pick localized value from a tuple-like (es, en) source */
export function pick<T>(es: T, en: T, lang: Lang): T {
  return lang === "en" ? en : es;
}
