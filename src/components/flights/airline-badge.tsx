import * as React from "react";
import { cn } from "@/lib/utils";

const COLORS = [
  "#C60C30",
  "#14213D",
  "#4DA8DA",
  "#D97706",
  "#0F766E",
  "#7C3AED",
  "#BE185D",
  "#1D4ED8",
];

function colorFor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return COLORS[h % COLORS.length];
}

function initials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function AirlineBadge({
  airline,
  className,
}: {
  airline: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs font-bold text-white",
        className
      )}
      style={{ backgroundColor: colorFor(airline) }}
      title={airline}
    >
      {initials(airline)}
    </span>
  );
}
