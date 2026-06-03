"use client";

import * as React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { CalendarDays, Minus, Plus, Tag, Check } from "lucide-react";

import type { Package, PackageAddon, AvailabilityDay } from "@/data/types";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AvailabilityCalendar } from "@/components/tours/availability-calendar";
import { useCurrency } from "@/components/providers";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

function Stepper({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-danish-navy">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="grid h-7 w-7 place-items-center rounded-full border border-border text-danish-navy disabled:opacity-30 hover:bg-secondary"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-4 text-center text-sm font-semibold">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(20, value + 1))}
          className="grid h-7 w-7 place-items-center rounded-full border border-border text-danish-navy hover:bg-secondary"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function TourBooking({
  pkg,
  addons,
  availability,
}: {
  pkg: Package;
  addons: PackageAddon[];
  availability: AvailabilityDay[];
}) {
  const { currency } = useCurrency();
  const [date, setDate] = React.useState<string>();
  const [adults, setAdults] = React.useState(2);
  const [children, setChildren] = React.useState(0);
  const [selectedAddons, setSelectedAddons] = React.useState<Set<string>>(
    new Set()
  );

  const disc = pkg.childDiscountPct ?? 25;
  const childPrice = Math.round(pkg.basePriceDkk * (1 - disc / 100));
  const addonsTotal = addons
    .filter((a) => selectedAddons.has(a.id))
    .reduce((sum, a) => sum + a.priceDkk, 0);
  const total =
    pkg.basePriceDkk * adults + childPrice * children + addonsTotal;

  const fmt = (n: number) => formatPrice(n, currency);

  const toggleAddon = (id: string) =>
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const bookHref = () => {
    const params = new URLSearchParams({
      package: pkg.slug,
      adults: String(adults),
      children: String(children),
    });
    if (date) params.set("date", date);
    if (selectedAddons.size)
      params.set("addons", Array.from(selectedAddons).join(","));
    return `/book?${params.toString()}`;
  };

  const dateLabel = date
    ? format(new Date(`${date}T00:00:00`), "EEE, d MMM yyyy")
    : null;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      {/* Pricing summary */}
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs font-medium text-muted-foreground">
            from
          </span>
          <p className="font-heading text-3xl font-bold text-danish-navy">
            {fmt(pkg.basePriceDkk)}
          </p>
          <span className="text-xs text-muted-foreground">per person</span>
        </div>
        <div className="text-right text-xs text-muted-foreground">
          <p>
            Children −{disc}%:{" "}
            <span className="font-semibold text-danish-navy">
              {fmt(childPrice)}
            </span>
          </p>
          {pkg.maxGroupSize && (
            <p className="mt-1">
              Private group up to {pkg.maxGroupSize}
            </p>
          )}
        </div>
      </div>

      <Separator className="my-4" />

      {/* Date */}
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-danish-navy">
        <CalendarDays className="h-4 w-4 text-danish-red" />
        Choose your departure
      </div>
      <AvailabilityCalendar
        availability={availability}
        selectedDate={date}
        onSelect={setDate}
      />

      <Separator className="my-4" />

      {/* Travelers */}
      <div className="space-y-3">
        <Stepper label="Adults" value={adults} min={1} onChange={setAdults} />
        <Stepper
          label="Children"
          value={children}
          min={0}
          onChange={setChildren}
        />
      </div>

      {/* Add-ons */}
      {addons.length > 0 && (
        <>
          <Separator className="my-4" />
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-danish-navy">
            <Tag className="h-4 w-4 text-danish-red" />
            Customize your trip
          </div>
          <div className="space-y-2">
            {addons.map((a) => {
              const on = selectedAddons.has(a.id);
              return (
                <button
                  key={a.id}
                  onClick={() => toggleAddon(a.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl border p-3 text-left transition-colors",
                    on
                      ? "border-danish-red bg-danish-red-soft"
                      : "border-border hover:border-danish-sky"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "grid h-5 w-5 shrink-0 place-items-center rounded-md border",
                        on
                          ? "border-danish-red bg-danish-red text-white"
                          : "border-muted-foreground/40"
                      )}
                    >
                      {on && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-danish-navy">
                        {a.name}
                      </span>
                      {a.description && (
                        <span className="block text-xs text-muted-foreground">
                          {a.description}
                        </span>
                      )}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-danish-navy">
                    +{fmt(a.priceDkk)}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <Separator className="my-4" />

      {/* Breakdown */}
      <div className="space-y-1.5 text-sm">
        <Row label={`Adults × ${adults}`} value={fmt(pkg.basePriceDkk * adults)} />
        {children > 0 && (
          <Row label={`Children × ${children}`} value={fmt(childPrice * children)} />
        )}
        {addonsTotal > 0 && <Row label="Add-ons" value={fmt(addonsTotal)} />}
        <div className="flex items-center justify-between pt-2 text-base font-bold text-danish-navy">
          <span>Total</span>
          <span>{fmt(total)}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Excludes 25% VAT, shown at checkout (demo).
        </p>
      </div>

      {date ? (
        <Button asChild size="lg" className="mt-4 w-full">
          <Link href={bookHref()}>Book This Package</Link>
        </Button>
      ) : (
        <Button size="lg" className="mt-4 w-full" disabled>
          Select a date to book
        </Button>
      )}
      {dateLabel && (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Departing {dateLabel}
        </p>
      )}

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-border bg-white/95 px-4 py-3 shadow-soft-lg backdrop-blur lg:hidden">
        <div>
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="font-heading text-lg font-bold text-danish-navy">
            {fmt(total)}
          </p>
        </div>
        {date ? (
          <Button asChild>
            <Link href={bookHref()}>Book now</Link>
          </Button>
        ) : (
          <Button disabled>Select a date</Button>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="font-medium text-danish-navy">{value}</span>
    </div>
  );
}
