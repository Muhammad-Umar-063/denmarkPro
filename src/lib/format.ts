/**
 * Currency + formatting helpers (DEMO).
 *
 * Prices are stored in DKK. We convert with FIXED demo rates — this is NOT a
 * live FX feed, just enough to show the currency switcher working.
 */

export const CURRENCIES = ["DKK", "EUR", "USD", "GBP"] as const;
export type Currency = (typeof CURRENCIES)[number];

/** Fixed demo conversion rates relative to 1 DKK. */
const RATES: Record<Currency, number> = {
  DKK: 1,
  EUR: 0.134,
  USD: 0.145,
  GBP: 0.115,
};

const LOCALES: Record<Currency, string> = {
  DKK: "da-DK",
  EUR: "de-DE",
  USD: "en-US",
  GBP: "en-GB",
};

export const CURRENCY_LABELS: Record<Currency, string> = {
  DKK: "Danish Krone",
  EUR: "Euro",
  USD: "US Dollar",
  GBP: "British Pound",
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  DKK: "kr",
  EUR: "€",
  USD: "$",
  GBP: "£",
};

export function convertFromDkk(amountDkk: number, currency: Currency): number {
  return amountDkk * RATES[currency];
}

interface FormatOptions {
  /** Show decimals (default false — tour prices are whole numbers). */
  decimals?: boolean;
}

/** Format a DKK amount into the chosen display currency. */
export function formatPrice(
  amountDkk: number,
  currency: Currency = "DKK",
  options: FormatOptions = {}
): string {
  const value = convertFromDkk(amountDkk, currency);
  try {
    return new Intl.NumberFormat(LOCALES[currency], {
      style: "currency",
      currency,
      minimumFractionDigits: options.decimals ? 2 : 0,
      maximumFractionDigits: options.decimals ? 2 : 0,
    }).format(value);
  } catch {
    // Fallback if Intl currency code unsupported in the runtime
    const rounded = options.decimals ? value.toFixed(2) : Math.round(value);
    return `${CURRENCY_SYMBOLS[currency]}${rounded}`;
  }
}

/** Pretty date for reviews, blog posts, offers, etc. */
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
