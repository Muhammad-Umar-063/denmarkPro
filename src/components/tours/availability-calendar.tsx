"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { AvailabilityDay, AvailabilityStatus } from "@/data/types";
import { cn } from "@/lib/utils";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const STATUS_STYLES: Record<AvailabilityStatus, string> = {
  available:
    "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 ring-1 ring-emerald-200",
  limited: "bg-amber-50 text-amber-700 hover:bg-amber-100 ring-1 ring-amber-200",
  full: "bg-secondary text-muted-foreground/50 line-through",
};

function iso(y: number, m: number, d: number): string {
  const mm = m + 1;
  return `${y}-${mm < 10 ? "0" + mm : mm}-${d < 10 ? "0" + d : d}`;
}

export function AvailabilityCalendar({
  availability,
  selectedDate,
  onSelect,
}: {
  availability: AvailabilityDay[];
  selectedDate?: string;
  onSelect: (date: string) => void;
}) {
  const byDate = React.useMemo(() => {
    const m = new Map<string, AvailabilityDay>();
    availability.forEach((a) => m.set(a.date, a));
    return m;
  }, [availability]);

  const sorted = React.useMemo(
    () => [...availability].map((a) => a.date).sort(),
    [availability]
  );
  const firstDate = sorted[0] ?? "2026-06-01";
  const lastDate = sorted[sorted.length - 1] ?? firstDate;

  const [view, setView] = React.useState(() => {
    const [y, m] = firstDate.split("-").map(Number);
    return { year: y, month: m - 1 };
  });

  const firstBound = {
    year: Number(firstDate.split("-")[0]),
    month: Number(firstDate.split("-")[1]) - 1,
  };
  const lastBound = {
    year: Number(lastDate.split("-")[0]),
    month: Number(lastDate.split("-")[1]) - 1,
  };
  const monthIndex = (v: { year: number; month: number }) =>
    v.year * 12 + v.month;
  const canPrev = monthIndex(view) > monthIndex(firstBound);
  const canNext = monthIndex(view) < monthIndex(lastBound);

  const daysInMonth = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const firstWeekday =
    (new Date(Date.UTC(view.year, view.month, 1)).getUTCDay() + 6) % 7;

  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button
          disabled={!canPrev}
          onClick={() =>
            setView((v) =>
              v.month === 0
                ? { year: v.year - 1, month: 11 }
                : { ...v, month: v.month - 1 }
            )
          }
          className="grid h-8 w-8 place-items-center rounded-lg border border-border text-danish-navy disabled:opacity-30 hover:bg-secondary"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-bold text-danish-navy">
          {MONTHS[view.month]} {view.year}
        </span>
        <button
          disabled={!canNext}
          onClick={() =>
            setView((v) =>
              v.month === 11
                ? { year: v.year + 1, month: 0 }
                : { ...v, month: v.month + 1 }
            )
          }
          className="grid h-8 w-8 place-items-center rounded-lg border border-border text-danish-navy disabled:opacity-30 hover:bg-secondary"
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <div key={`e${i}`} />;
          const date = iso(view.year, view.month, day);
          const a = byDate.get(date);
          const selected = selectedDate === date;
          if (!a) {
            return (
              <div
                key={date}
                className="grid h-9 place-items-center rounded-lg text-sm text-muted-foreground/30"
              >
                {day}
              </div>
            );
          }
          const disabled = a.status === "full";
          return (
            <button
              key={date}
              disabled={disabled}
              onClick={() => onSelect(date)}
              title={
                a.status === "full"
                  ? "Sold out"
                  : `${a.spotsLeft} spot${a.spotsLeft === 1 ? "" : "s"} left`
              }
              className={cn(
                "grid h-9 place-items-center rounded-lg text-sm font-medium transition-colors",
                STATUS_STYLES[a.status],
                selected && "ring-2 ring-danish-red ring-offset-1",
                disabled && "cursor-not-allowed"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded ring-1 ring-emerald-200 bg-emerald-50" />
          Available
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded ring-1 ring-amber-200 bg-amber-50" />
          Limited (&lt;5)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-secondary" />
          Sold out
        </span>
      </div>
    </div>
  );
}
