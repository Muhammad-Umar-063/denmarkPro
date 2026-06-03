"use client";

import * as React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CURRENCIES, type Currency } from "@/lib/format";
import type { LanguageCode } from "@/lib/site-config";

/**
 * Site preferences (currency + language) held in React context and mirrored to
 * localStorage. Demo only — no server. We start from defaults on the server and
 * hydrate from localStorage after mount to avoid hydration mismatches.
 */

interface SitePrefs {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  language: LanguageCode;
  setLanguage: (l: LanguageCode) => void;
  /** True once we've read localStorage on the client. */
  ready: boolean;
}

const SitePrefsContext = React.createContext<SitePrefs | null>(null);

const CURRENCY_KEY = "vdp:currency";
const LANGUAGE_KEY = "vdp:language";

export function SitePrefsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currency, setCurrencyState] = React.useState<Currency>("DKK");
  const [language, setLanguageState] = React.useState<LanguageCode>("EN");
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const c = localStorage.getItem(CURRENCY_KEY) as Currency | null;
      if (c && (CURRENCIES as readonly string[]).includes(c)) {
        setCurrencyState(c);
      }
      const l = localStorage.getItem(LANGUAGE_KEY) as LanguageCode | null;
      if (l) setLanguageState(l);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const setCurrency = React.useCallback((c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem(CURRENCY_KEY, c);
    } catch {
      /* ignore */
    }
  }, []);

  const setLanguage = React.useCallback((l: LanguageCode) => {
    setLanguageState(l);
    try {
      localStorage.setItem(LANGUAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const value = React.useMemo<SitePrefs>(
    () => ({ currency, setCurrency, language, setLanguage, ready }),
    [currency, setCurrency, language, setLanguage, ready]
  );

  return (
    <SitePrefsContext.Provider value={value}>
      <TooltipProvider delayDuration={150}>{children}</TooltipProvider>
    </SitePrefsContext.Provider>
  );
}

export function useSitePrefs(): SitePrefs {
  const ctx = React.useContext(SitePrefsContext);
  if (!ctx) {
    throw new Error("useSitePrefs must be used within <SitePrefsProvider>");
  }
  return ctx;
}

export function useCurrency() {
  const { currency, setCurrency } = useSitePrefs();
  return { currency, setCurrency };
}

export function useLanguage() {
  const { language, setLanguage } = useSitePrefs();
  return { language, setLanguage };
}
