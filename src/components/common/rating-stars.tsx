import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  /** 0–5, supports halves visually via fill width. */
  value: number;
  /** Number of reviews, shown after the score if provided. */
  count?: number;
  /** Show the numeric score (e.g. 4.8). */
  showValue?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
} as const;

export function RatingStars({
  value,
  count,
  showValue = true,
  size = "md",
  className,
}: RatingStarsProps) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const star = SIZES[size];

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="relative inline-flex" aria-hidden>
        <div className="flex text-muted-foreground/30">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn(star, "fill-current")} />
          ))}
        </div>
        <div
          className="absolute inset-0 flex overflow-hidden text-amber-400"
          style={{ width: `${pct}%` }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn(star, "shrink-0 fill-current")} />
          ))}
        </div>
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-danish-navy">
          {value.toFixed(1)}
        </span>
      )}
      {typeof count === "number" && (
        <span className="text-sm text-muted-foreground">
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}
