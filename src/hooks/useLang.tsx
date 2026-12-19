import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import type { Lang, Localized } from '../data/types';
import { pick as pickLocalized, t as translate, type StringKey } from '../lib/i18n';

interface LangContextValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  t: (key: StringKey) => string;
  pick: (value: Localized) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

/**
 * Language follows the URL: `/` is Arabic (default), `/en` is English.
 * The document `lang`/`dir` attributes are kept in sync so every
 * layout rule (RTL or LTR) applies automatically.
 */
export function LangProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const lang: Lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      t: (key) => translate(lang, key),
      pick: (localized) => pickLocalized(localized, lang),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
