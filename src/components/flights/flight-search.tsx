"use client";

import * as React from "react";
import Link from "next/link";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import {
  ArrowRight,
  ArrowLeftRight,
  Plane,
  PlaneTakeoff,
  PlaneLanding,
  Clock,
  Users,
  ChevronDown,
  Minus,
  Plus,
  Check,
  Info,
  Search,
} from "lucide-react";

import type { Flight, Airport } from "@/data/types";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AirlineBadge } from "@/components/flights/airline-badge";
import { useCurrency } from "@/components/providers";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const TRIP_TYPES = [
  { key: "round", label: "Round-trip" },
  { key: "oneway", label: "One-way" },
  { key: "multi", label: "Multi-city" },
] as const;

const CABINS = ["Any", "Economy", "Premium", "Business"] as const;
const TIME_BUCKETS = [
  { key: "morning", label: "Morning", from: 5, to: 12 },
  { key: "afternoon", label: "Afternoon", from: 12, to: 18 },
  { key: "evening", label: "Evening", from: 18, to: 24 },
  { key: "night", label: "Night", from: 0, to: 5 },
];
const SORTS = [
  { key: "price", label: "Cheapest" },
  { key: "duration", label: "Fastest" },
  { key: "departure", label: "Earliest departure" },
  { key: "stops", label: "Fewest stops" },
];

function minToHm(min: number): string {
  return `${Math.floor(min / 60)}h ${min % 60}m`;
}
function toMin(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function AirportField({
  label,
  value,
  onChange,
  airports,
  icon,
}: {
  label: string;
  value: string;
  onChange: (iata: string) => void;
  airports: Airport[];
  icon: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const selected = airports.find((a) => a.iata === value);
  const list = airports
    .filter((a) =>
      `${a.iata} ${a.city} ${a.name} ${a.country}`
        .toLowerCase()
        .includes(q.toLowerCase())
    )
    .slice(0, 8);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="flex w-full items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 text-left hover:border-danish-sky">
          {icon}
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {label}
            </span>
            <span className="block truncate text-sm font-medium text-danish-navy">
              {selected
                ? `${selected.iata} · ${selected.city}`
                : "Select airport"}
            </span>
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-2" align="start">
        <div className="mb-2 flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="City or airport code"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        <div className="max-h-64 overflow-y-auto">
          {list.map((a) => (
            <button
              key={a.iata}
              onClick={() => {
                onChange(a.iata);
                setOpen(false);
                setQ("");
              }}
              className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-secondary"
            >
              <span>
                <span className="block text-sm font-medium text-danish-navy">
                  {a.city}{" "}
                  <span className="text-muted-foreground">({a.iata})</span>
                </span>
                <span className="block text-xs text-muted-foreground">
                  {a.name}
                </span>
              </span>
              {value === a.iata && (
                <Check className="h-4 w-4 text-danish-red" />
              )}
            </button>
          ))}
          {list.length === 0 && (
            <p className="px-2 py-4 text-center text-sm text-muted-foreground">
              No airports found
            </p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function FlightSearch({
  flights,
  airports,
}: {
  flights: Flight[];
  airports: Airport[];
}) {
  const { currency } = useCurrency();
  const fmt = (n: number) => formatPrice(n, currency);

  const [trip, setTrip] = React.useState<(typeof TRIP_TYPES)[number]["key"]>(
    "round"
  );
  const [origin, setOrigin] = React.useState("CPH");
  const [dest, setDest] = React.useState("LHR");
  const [range, setRange] = React.useState<DateRange | undefined>();
  const [departDate, setDepartDate] = React.useState<string>();
  const [pax, setPax] = React.useState({ adults: 1, children: 0, infants: 0 });
  const [cabin, setCabin] = React.useState<(typeof CABINS)[number]>("Any");

  // filters
  const [airlines, setAirlines] = React.useState<string[]>([]);
  const [stopsFilter, setStopsFilter] = React.useState<"any" | "0" | "1">("any");
  const [buckets, setBuckets] = React.useState<string[]>([]);
  const PRICE_MAX = 2600;
  const [price, setPrice] = React.useState<[number, number]>([0, PRICE_MAX]);
  const [sort, setSort] = React.useState("price");
  const [selected, setSelected] = React.useState<Flight | null>(null);

  const allAirlines = React.useMemo(
    () => Array.from(new Set(flights.map((f) => f.airline))).sort(),
    [flights]
  );

  const routeFlights = React.useMemo(
    () =>
      flights.filter(
        (f) => f.originIata === origin && f.destIata === dest
      ),
    [flights, origin, dest]
  );

  const results = React.useMemo(() => {
    const list = routeFlights.filter((f) => {
      if (cabin !== "Any" && f.cabin !== cabin) return false;
      if (airlines.length && !airlines.includes(f.airline)) return false;
      if (stopsFilter === "0" && f.stops !== 0) return false;
      if (stopsFilter === "1" && f.stops < 1) return false;
      if (price[0] > 0 && f.priceDkk < price[0]) return false;
      if (price[1] < PRICE_MAX && f.priceDkk > price[1]) return false;
      if (buckets.length) {
        const h = Math.floor(toMin(f.departTime) / 60);
        const inBucket = buckets.some((b) => {
          const def = TIME_BUCKETS.find((x) => x.key === b)!;
          return h >= def.from && h < def.to;
        });
        if (!inBucket) return false;
      }
      return true;
    });
    const sorted = [...list];
    switch (sort) {
      case "duration":
        sorted.sort((a, b) => a.durationMin - b.durationMin);
        break;
      case "departure":
        sorted.sort((a, b) => toMin(a.departTime) - toMin(b.departTime));
        break;
      case "stops":
        sorted.sort((a, b) => a.stops - b.stops);
        break;
      default:
        sorted.sort((a, b) => a.priceDkk - b.priceDkk);
    }
    return sorted;
  }, [routeFlights, cabin, airlines, stopsFilter, buckets, price, sort]);

  const cheapest = routeFlights.length
    ? Math.min(...routeFlights.map((f) => f.priceDkk))
    : 0;

  // Deterministic price-by-day strip for the route.
  const priceStrip = React.useMemo(() => {
    if (!cheapest) return [];
    const base = new Date("2026-06-15T00:00:00Z");
    return Array.from({ length: 8 }, (_, i) => {
      const d = new Date(base.getTime() + i * 86_400_000);
      const iso = d.toISOString().slice(0, 10);
      const wobble = 1 + ((i * 37) % 11) / 25 - (i % 3 === 0 ? 0.08 : 0);
      return {
        iso,
        label: d.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
        }),
        price: Math.round((cheapest * wobble) / 10) * 10,
      };
    });
  }, [cheapest]);

  const toggle = (
    list: string[],
    set: (v: string[]) => void,
    value: string
  ) => set(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);

  const swap = () => {
    setOrigin(dest);
    setDest(origin);
  };

  const paxTotal = pax.adults + pax.children + pax.infants;
  const oa = airports.find((a) => a.iata === origin);
  const da = airports.find((a) => a.iata === dest);

  const bookHref = (f: Flight) =>
    `/book?flight=${f.id}&adults=${pax.adults}&children=${pax.children}`;

  return (
    <>
      {/* Search band */}
      <div className="border-b border-border bg-danish-navy py-8 text-white">
        <Container>
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Find flights to Denmark
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
            <Info className="h-4 w-4 text-danish-sky-light" />
            Demo flight data — search and compare, but flights are not bookable.
          </p>

          <div className="mt-5 rounded-2xl bg-white p-3 text-danish-navy shadow-soft-lg sm:p-4">
            <div className="mb-3 flex flex-wrap gap-1.5">
              {TRIP_TYPES.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTrip(t.key)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                    trip === t.key
                      ? "bg-danish-red text-white"
                      : "text-danish-navy hover:bg-secondary"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid gap-2 lg:grid-cols-[1fr_auto_1fr_1.1fr_1fr_auto]">
              <AirportField
                label="From"
                value={origin}
                onChange={setOrigin}
                airports={airports}
                icon={<PlaneTakeoff className="h-5 w-5 shrink-0 text-danish-red" />}
              />
              <button
                onClick={swap}
                aria-label="Swap"
                className="hidden h-10 w-10 shrink-0 place-items-center self-center rounded-full border border-border hover:bg-secondary lg:grid"
              >
                <ArrowLeftRight className="h-4 w-4 text-danish-navy" />
              </button>
              <AirportField
                label="To"
                value={dest}
                onChange={setDest}
                airports={airports}
                icon={<PlaneLanding className="h-5 w-5 shrink-0 text-danish-red" />}
              />

              <Popover>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 text-left hover:border-danish-sky">
                    <Clock className="h-5 w-5 shrink-0 text-danish-red" />
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {trip === "round" ? "Dates" : "Date"}
                      </span>
                      <span className="block truncate text-sm font-medium text-danish-navy">
                        {range?.from
                          ? trip === "round" && range.to
                            ? `${format(range.from, "d MMM")} – ${format(range.to, "d MMM")}`
                            : format(range.from, "d MMM")
                          : "Add dates"}
                      </span>
                    </span>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    numberOfMonths={2}
                    selected={range}
                    onSelect={setRange}
                    disabled={{ before: new Date() }}
                  />
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 text-left hover:border-danish-sky">
                    <Users className="h-5 w-5 shrink-0 text-danish-red" />
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Passengers
                      </span>
                      <span className="block text-sm font-medium text-danish-navy">
                        {paxTotal} · {cabin}
                      </span>
                    </span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-64" align="start">
                  {(
                    [
                      ["adults", "Adults", "12+"],
                      ["children", "Children", "2–11"],
                      ["infants", "Infants", "0–1"],
                    ] as const
                  ).map(([key, label, hint]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between py-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-danish-navy">
                          {label}
                        </p>
                        <p className="text-xs text-muted-foreground">{hint}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            setPax((p) => ({
                              ...p,
                              [key]: Math.max(
                                key === "adults" ? 1 : 0,
                                p[key] - 1
                              ),
                            }))
                          }
                          className="grid h-7 w-7 place-items-center rounded-full border border-border hover:bg-secondary"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-4 text-center text-sm font-semibold">
                          {pax[key]}
                        </span>
                        <button
                          onClick={() =>
                            setPax((p) => ({ ...p, [key]: p[key] + 1 }))
                          }
                          className="grid h-7 w-7 place-items-center rounded-full border border-border hover:bg-secondary"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <Separator className="my-2" />
                  <div className="py-1">
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Cabin
                    </p>
                    <Select
                      value={cabin}
                      onValueChange={(v) => setCabin(v as typeof cabin)}
                    >
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CABINS.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </PopoverContent>
              </Popover>

              <Button size="lg" className="h-full min-h-[3rem]">
                <Search className="h-4 w-4" />
                Search
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        {/* Price calendar strip */}
        {priceStrip.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-sm font-semibold text-danish-navy">
              Cheapest fares by day{" "}
              <span className="font-normal text-muted-foreground">
                ({oa?.iata} → {da?.iata})
              </span>
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {priceStrip.map((d) => {
                const isMin =
                  d.price === Math.min(...priceStrip.map((x) => x.price));
                return (
                  <button
                    key={d.iso}
                    onClick={() => setDepartDate(d.iso)}
                    className={cn(
                      "flex min-w-[88px] flex-col items-center rounded-xl border px-3 py-2 transition-colors",
                      departDate === d.iso
                        ? "border-danish-red bg-danish-red-soft"
                        : "border-border bg-card hover:border-danish-sky",
                      isMin && "ring-1 ring-emerald-300"
                    )}
                  >
                    <span className="text-xs text-muted-foreground">
                      {d.label}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-bold",
                        isMin ? "text-emerald-600" : "text-danish-navy"
                      )}
                    >
                      {fmt(d.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex gap-8">
          {/* Filters */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 space-y-5 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-danish-navy">
                  Stops
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["any", "Any"],
                      ["0", "Direct"],
                      ["1", "1+ stop"],
                    ] as const
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      onClick={() => setStopsFilter(k)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm font-medium",
                        stopsFilter === k
                          ? "border-danish-red bg-danish-red text-white"
                          : "border-border hover:bg-secondary"
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-danish-navy">
                  Departure time
                </h3>
                <div className="flex flex-wrap gap-2">
                  {TIME_BUCKETS.map((b) => (
                    <button
                      key={b.key}
                      onClick={() => toggle(buckets, setBuckets, b.key)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm font-medium",
                        buckets.includes(b.key)
                          ? "border-danish-red bg-danish-red text-white"
                          : "border-border hover:bg-secondary"
                      )}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-danish-navy">
                  Price range
                </h3>
                <Slider
                  value={price}
                  min={0}
                  max={PRICE_MAX}
                  step={100}
                  minStepsBetweenThumbs={1}
                  onValueChange={(v) => setPrice(v as [number, number])}
                />
                <div className="mt-2 flex justify-between text-sm font-medium text-danish-navy">
                  <span>{fmt(price[0])}</span>
                  <span>
                    {price[1] >= PRICE_MAX ? `${fmt(PRICE_MAX)}+` : fmt(price[1])}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-danish-navy">
                  Airlines
                </h3>
                <div className="space-y-1.5">
                  {allAirlines.map((a) => (
                    <button
                      key={a}
                      onClick={() => toggle(airlines, setAirlines, a)}
                      className="flex w-full items-center gap-2 rounded-lg px-1 py-1 text-left text-sm hover:bg-secondary"
                    >
                      <span
                        className={cn(
                          "grid h-4 w-4 place-items-center rounded border",
                          airlines.includes(a)
                            ? "border-danish-red bg-danish-red text-white"
                            : "border-muted-foreground/40"
                        )}
                      >
                        {airlines.includes(a) && <Check className="h-3 w-3" />}
                      </span>
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="min-w-0 flex-1">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-danish-navy">
                  {results.length}
                </span>{" "}
                flights {oa && da ? `${oa.city} → ${da.city}` : ""}
              </p>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="h-9 w-[190px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORTS.map((s) => (
                    <SelectItem key={s.key} value={s.key}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {results.length === 0 ? (
              <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-secondary/40 py-20 text-center">
                <Plane className="h-10 w-10 text-muted-foreground/40" />
                <p className="mt-3 font-heading text-lg font-bold text-danish-navy">
                  No flights for this route
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try another origin/destination (e.g. CPH → AAL) or clear
                  filters.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {results.map((f) => (
                  <div
                    key={f.id}
                    className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft sm:flex-row sm:items-center"
                  >
                    <div className="flex flex-1 items-center gap-4">
                      <AirlineBadge airline={f.airline} />
                      <div className="flex flex-1 items-center justify-between gap-3">
                        <div className="text-center">
                          <p className="font-heading text-lg font-bold text-danish-navy">
                            {f.departTime}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {f.originIata}
                          </p>
                        </div>
                        <div className="flex flex-1 flex-col items-center">
                          <span className="text-xs text-muted-foreground">
                            {minToHm(f.durationMin)}
                          </span>
                          <span className="my-1 h-px w-full max-w-[120px] bg-border" />
                          <span className="text-xs font-medium text-muted-foreground">
                            {f.stops === 0
                              ? "Direct"
                              : `${f.stops} stop${f.stops > 1 ? "s" : ""}`}
                          </span>
                        </div>
                        <div className="text-center">
                          <p className="font-heading text-lg font-bold text-danish-navy">
                            {f.arriveTime}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {f.destIata}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-border pt-3 sm:flex-col sm:items-end sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                      <div className="text-right">
                        <p className="font-heading text-xl font-bold text-danish-navy">
                          {fmt(f.priceDkk)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {f.cabin} · {f.airline}
                        </p>
                      </div>
                      <Button size="sm" onClick={() => setSelected(f)}>
                        Select
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Selected flight side panel */}
      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="w-[92vw] max-w-md">
          {selected && (
            <>
              <SheetHeader className="text-left">
                <SheetTitle>Flight summary</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-5">
                <div className="flex items-center gap-3">
                  <AirlineBadge airline={selected.airline} className="h-11 w-11" />
                  <div>
                    <p className="font-heading font-bold text-danish-navy">
                      {selected.airline}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selected.cabin}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-heading text-2xl font-bold text-danish-navy">
                        {selected.departTime}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {oa?.city} ({selected.originIata})
                      </p>
                    </div>
                    <div className="flex flex-col items-center text-muted-foreground">
                      <Plane className="h-4 w-4" />
                      <span className="text-xs">
                        {minToHm(selected.durationMin)}
                      </span>
                      <span className="text-xs">
                        {selected.stops === 0
                          ? "Direct"
                          : `${selected.stops} stop`}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-heading text-2xl font-bold text-danish-navy">
                        {selected.arriveTime}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {da?.city} ({selected.destIata})
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-secondary p-4">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Total ({paxTotal} passenger{paxTotal > 1 ? "s" : ""})
                    </p>
                    <p className="font-heading text-2xl font-bold text-danish-navy">
                      {fmt(selected.priceDkk * Math.max(1, paxTotal))}
                    </p>
                  </div>
                </div>

                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Info className="h-3.5 w-3.5" />
                  Demo data — adding to a trip is simulated.
                </p>

                <Button asChild size="lg" className="w-full">
                  <Link href={bookHref(selected)}>
                    Add to trip / Continue
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
