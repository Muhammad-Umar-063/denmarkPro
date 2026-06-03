"use client";

import * as React from "react";
import { Check, ChevronDown, Globe, Coins } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrency, useLanguage } from "@/components/providers";
import { CURRENCIES, CURRENCY_LABELS, type Currency } from "@/lib/format";
import { LANGUAGES } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function CurrencySwitcher({ className }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-danish-navy outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
      >
        <Coins className="h-4 w-4 text-muted-foreground" />
        {currency}
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Currency</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {CURRENCIES.map((c: Currency) => (
          <DropdownMenuItem
            key={c}
            onSelect={() => setCurrency(c)}
            className="flex items-center justify-between"
          >
            <span>
              <span className="font-semibold">{c}</span>{" "}
              <span className="text-muted-foreground">
                · {CURRENCY_LABELS[c]}
              </span>
            </span>
            {currency === c && <Check className="h-4 w-4 text-danish-red" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-danish-navy outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
      >
        <Globe className="h-4 w-4 text-muted-foreground" />
        {language}
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>Language (demo)</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {LANGUAGES.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onSelect={() => setLanguage(l.code)}
            className="flex items-center justify-between"
          >
            <span>
              <span className="font-semibold">{l.code}</span>{" "}
              <span className="text-muted-foreground">· {l.label}</span>
            </span>
            {language === l.code && <Check className="h-4 w-4 text-danish-red" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
