"use client";

import * as React from "react";
import { useCurrency } from "@/components/providers";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  /** Amount stored in DKK. */
  amountDkk: number;
  /** Suffix like "/ person" or "/ night". */
  suffix?: string;
  /** Show "from" prefix. */
  from?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-2xl",
} as const;

/**
 * Renders a DKK amount in the user's selected display currency.
 * Uses a default DKK render on the server / before hydration to keep markup
 * stable, then re-renders once the currency context is ready.
 */
export function PriceDisplay({
  amountDkk,
  suffix,
  from = false,
  size = "md",
  className,
}: PriceDisplayProps) {
  const { currency } = useCurrency();

  return (
    <span className={cn("inline-flex items-baseline gap-1", className)}>
      {from && (
        <span className="text-xs font-medium text-muted-foreground">from</span>
      )}
      <span className={cn("font-bold text-danish-navy", SIZE[size])}>
        {formatPrice(amountDkk, currency)}
      </span>
      {suffix && (
        <span className="text-xs font-medium text-muted-foreground">
          {suffix}
        </span>
      )}
    </span>
  );
}
