"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import {
  LayoutGrid,
  List,
  Map as MapIcon,
  SlidersHorizontal,
  Check,
  X,
  Search,
  CalendarDays,
  Users,
  BedDouble,
  ChevronDown,
  MapPin,
  Minus,
  Plus,
} from "lucide-react";

import type { Hotel, HotelType, Destination } from "@/data/types";
import { Container } from "@/components/common/container";
import { HotelCard } from "@/components/hotels/hotel-card";
import { AmenityIcon } from "@/components/hotels/amenity-icon";
import { ClusterMap } from "@/components/map/cluster-map";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useCurrency } from "@/components/providers";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const TYPES: HotelType[] = [
  "Hotel",
  "Boutique",
  "Airbnb",
  "Guesthouse",
  "Hostel",
  "Glamping",
  "Cabin",
];
const AMENITIES = [
  "Wi-Fi",
  "Parking",
  "Pool",
  "Pet-friendly",
  "Breakfast",
  "Gym",
  "Spa",
];
const STARS = [5, 4, 3, 2];
const SORTS = [
  { key: "rating", label: "Top rated" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "distance", label: "Distance from centre" },
  { key: "stars", label: "Star rating" },
];
const PRICE_MAX = 3000;

function FilterChip({
  label,
  active,
  onClick,
  icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-danish-red bg-danish-red text-white"
          : "border-border bg-white text-danish-navy hover:border-danish-sky hover:bg-secondary"
      )}
    >
      {active ? <Check className="h-3.5 w-3.5" /> : icon}
      {label}
    </button>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-4">
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-danish-navy">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Stepper({
  value,
  min,
  onChange,
}: {
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="grid h-7 w-7 place-items-center rounded-full border border-border disabled:opacity-30 hover:bg-secondary"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-4 text-center text-sm font-semibold">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="grid h-7 w-7 place-items-center rounded-full border border-border hover:bg-secondary"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function HotelListing({
  hotels,
  destinations,
}: {
  hotels: Hotel[];
  destinations: Destination[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const { currency } = useCurrency();

  const getList = React.useCallback(
    (k: string) => {
      const v = sp.get(k);
      return v ? v.split(",").filter(Boolean) : [];
    },
    [sp]
  );

  const dest = sp.get("dest") || sp.get("destination") || "any";
  const types = getList("type");
  const amens = getList("amen");
  const stars = getList("star");
  const grating = sp.get("grating") || "";
  const maxDist = Number(sp.get("dist")) || 10;
  const pmin = Number(sp.get("pmin")) || 0;
  const pmax = Number(sp.get("pmax")) || PRICE_MAX;
  const sort = sp.get("sort") || "rating";
  const view = (sp.get("view") as "grid" | "list" | "map") || "grid";

  const [price, setPrice] = React.useState<[number, number]>([pmin, pmax]);
  React.useEffect(() => setPrice([pmin, pmax]), [pmin, pmax]);
  const [dist, setDist] = React.useState(maxDist);
  React.useEffect(() => setDist(maxDist), [maxDist]);

  // Search-bar-only state (demo: passed along, not filtering the list)
  const [range, setRange] = React.useState<DateRange | undefined>();
  const [guests, setGuests] = React.useState(2);
  const [rooms, setRooms] = React.useState(1);

  const setParam = React.useCallback(
    (updates: Record<string, string | string[] | undefined>) => {
      const params = new URLSearchParams(sp.toString());
      for (const [k, v] of Object.entries(updates)) {
        if (!v || (Array.isArray(v) && v.length === 0)) params.delete(k);
        else params.set(k, Array.isArray(v) ? v.join(",") : String(v));
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [sp, router, pathname]
  );

  const toggle = (key: string, value: string) => {
    const cur = getList(key);
    const next = cur.includes(value)
      ? cur.filter((x) => x !== value)
      : [...cur, value];
    setParam({ [key]: next });
  };

  const clearAll = () => router.replace(pathname, { scroll: false });

  const filtered = React.useMemo(() => {
    const list = hotels.filter((h) => {
      if (dest !== "any" && h.destination !== dest) return false;
      if (types.length && !types.includes(h.type)) return false;
      if (stars.length && !stars.includes(String(h.starRating))) return false;
      if (amens.length && !amens.every((a) => h.amenities.includes(a)))
        return false;
      if (grating === "9" && h.guestRating < 9) return false;
      if (grating === "8" && h.guestRating < 8) return false;
      if (h.distanceFromCenterKm > maxDist) return false;
      if (h.pricePerNightDkk < pmin || h.pricePerNightDkk > pmax) return false;
      return true;
    });
    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.pricePerNightDkk - b.pricePerNightDkk);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.pricePerNightDkk - a.pricePerNightDkk);
        break;
      case "distance":
        sorted.sort((a, b) => a.distanceFromCenterKm - b.distanceFromCenterKm);
        break;
      case "stars":
        sorted.sort((a, b) => b.starRating - a.starRating);
        break;
      default:
        sorted.sort((a, b) => b.guestRating - a.guestRating);
    }
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    hotels,
    dest,
    types.join(),
    amens.join(),
    stars.join(),
    grating,
    maxDist,
    pmin,
    pmax,
    sort,
  ]);

  const activeCount =
    types.length +
    amens.length +
    stars.length +
    (dest !== "any" ? 1 : 0) +
    (grating ? 1 : 0) +
    (maxDist < 10 ? 1 : 0) +
    (pmin > 0 ? 1 : 0) +
    (pmax < PRICE_MAX ? 1 : 0);

  const mapMarkers = filtered.map((h) => ({
    id: h.slug,
    lat: h.lat,
    lng: h.lng,
    title: h.name,
    type: "hotel" as const,
    description: `${h.type} · ${h.guestRating.toFixed(1)}/10`,
    image: h.images[0],
    price: `${formatPrice(h.pricePerNightDkk, currency)} / night`,
    href: `/hotels/${h.slug}`,
  }));

  const dateLabel =
    range?.from && range?.to
      ? `${format(range.from, "d MMM")} – ${format(range.to, "d MMM")}`
      : "Check-in – Check-out";

  const Filters = (
    <div className="divide-y divide-border">
      <Section title="Popular filters">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="Guest rating 8+"
            active={grating === "8"}
            onClick={() => setParam({ grating: grating === "8" ? undefined : "8" })}
          />
          <FilterChip
            label="Guest rating 9+"
            active={grating === "9"}
            onClick={() => setParam({ grating: grating === "9" ? undefined : "9" })}
          />
        </div>
      </Section>
      <Section title="Price per night">
        <Slider
          value={price}
          min={0}
          max={PRICE_MAX}
          step={100}
          minStepsBetweenThumbs={1}
          onValueChange={(v) => setPrice(v as [number, number])}
          onValueCommit={(v) =>
            setParam({
              pmin: v[0] > 0 ? String(v[0]) : undefined,
              pmax: v[1] < PRICE_MAX ? String(v[1]) : undefined,
            })
          }
          className="mt-2"
        />
        <div className="mt-3 flex items-center justify-between text-sm font-medium text-danish-navy">
          <span>{formatPrice(price[0], currency)}</span>
          <span>
            {price[1] >= PRICE_MAX
              ? `${formatPrice(PRICE_MAX, currency)}+`
              : formatPrice(price[1], currency)}
          </span>
        </div>
      </Section>
      <Section title="Accommodation type">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <FilterChip
              key={t}
              label={t}
              active={types.includes(t)}
              onClick={() => toggle("type", t)}
            />
          ))}
        </div>
      </Section>
      <Section title="Star rating">
        <div className="flex flex-wrap gap-2">
          {STARS.map((s) => (
            <FilterChip
              key={s}
              label={`${s} ★`}
              active={stars.includes(String(s))}
              onClick={() => toggle("star", String(s))}
            />
          ))}
        </div>
      </Section>
      <Section title="Amenities">
        <div className="flex flex-wrap gap-2">
          {AMENITIES.map((a) => (
            <FilterChip
              key={a}
              label={a}
              active={amens.includes(a)}
              onClick={() => toggle("amen", a)}
              icon={<AmenityIcon name={a} className="h-3.5 w-3.5" />}
            />
          ))}
        </div>
      </Section>
      <Section title={`Distance from centre: within ${dist} km`}>
        <Slider
          value={[dist]}
          min={1}
          max={10}
          step={1}
          onValueChange={(v) => setDist(v[0])}
          onValueCommit={(v) =>
            setParam({ dist: v[0] < 10 ? String(v[0]) : undefined })
          }
          className="mt-2"
        />
      </Section>
    </div>
  );

  return (
    <>
      {/* Search bar band */}
      <div className="border-b border-border bg-danish-cream">
        <Container className="py-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-danish-red">
            Stays in Denmark
          </p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold text-danish-navy sm:text-4xl">
            Find your perfect place to stay
          </h1>

          <div className="mt-5 grid gap-2 rounded-2xl border border-border bg-white p-2 shadow-soft md:grid-cols-[1.3fr_1.2fr_1fr_1fr_auto]">
            <div className="flex items-center gap-2 rounded-xl px-3 py-1.5">
              <MapPin className="h-5 w-5 shrink-0 text-danish-red" />
              <div className="w-full">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Destination
                </label>
                <Select
                  value={dest}
                  onValueChange={(v) =>
                    setParam({ dest: v === "any" ? undefined : v })
                  }
                >
                  <SelectTrigger className="h-7 w-full border-0 p-0 text-sm font-medium text-danish-navy shadow-none focus:ring-0">
                    <SelectValue placeholder="Anywhere" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Anywhere in Denmark</SelectItem>
                    {destinations.map((d) => (
                      <SelectItem key={d.slug} value={d.slug}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-left hover:bg-secondary">
                  <CalendarDays className="h-5 w-5 shrink-0 text-danish-red" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                      Dates
                    </span>
                    <span className="text-sm font-medium text-danish-navy">
                      {dateLabel}
                    </span>
                  </div>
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
                <button className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-left hover:bg-secondary">
                  <Users className="h-5 w-5 shrink-0 text-danish-red" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                      Guests
                    </span>
                    <span className="text-sm font-medium text-danish-navy">
                      {guests} guests
                    </span>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-56" align="start">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-danish-navy">
                    Guests
                  </span>
                  <Stepper value={guests} min={1} onChange={setGuests} />
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-left hover:bg-secondary">
                  <BedDouble className="h-5 w-5 shrink-0 text-danish-red" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                      Rooms
                    </span>
                    <span className="text-sm font-medium text-danish-navy">
                      {rooms} {rooms === 1 ? "room" : "rooms"}
                    </span>
                  </div>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-56" align="start">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-danish-navy">
                    Rooms
                  </span>
                  <Stepper value={rooms} min={1} onChange={setRooms} />
                </div>
              </PopoverContent>
            </Popover>

            <Button size="lg" className="h-full min-h-[3rem]">
              <Search className="h-4 w-4" />
              Search
            </Button>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex gap-8">
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg font-bold text-danish-navy">
                  Filters
                </span>
                <button
                  onClick={clearAll}
                  className="text-sm font-medium text-danish-red hover:underline"
                >
                  Clear all
                </button>
              </div>
              {Filters}
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-danish-navy">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "stay" : "stays"} found
              </p>
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4" />
                      Filters
                      {activeCount > 0 && (
                        <span className="ml-1 grid h-5 min-w-5 place-items-center rounded-full bg-danish-red px-1 text-xs text-white">
                          {activeCount}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="left"
                    className="w-[88vw] max-w-sm overflow-y-auto"
                  >
                    <SheetHeader className="text-left">
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    {Filters}
                  </SheetContent>
                </Sheet>

                <Select value={sort} onValueChange={(v) => setParam({ sort: v })}>
                  <SelectTrigger className="h-9 w-[180px]">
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

                <div className="flex items-center rounded-lg border border-border p-0.5">
                  {(
                    [
                      ["grid", LayoutGrid],
                      ["list", List],
                      ["map", MapIcon],
                    ] as const
                  ).map(([v, Icon]) => (
                    <button
                      key={v}
                      aria-label={`${v} view`}
                      onClick={() =>
                        setParam({ view: v === "grid" ? undefined : v })
                      }
                      className={cn(
                        "grid h-8 w-8 place-items-center rounded-md transition-colors",
                        view === v
                          ? "bg-danish-navy text-white"
                          : "text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeCount > 0 && (
              <button
                onClick={clearAll}
                className="mb-5 text-xs font-semibold text-danish-red hover:underline"
              >
                Clear all filters
              </button>
            )}

            {filtered.length === 0 ? (
              <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-secondary/40 py-20 text-center">
                <X className="h-10 w-10 text-muted-foreground/50" />
                <p className="mt-3 font-heading text-lg font-bold text-danish-navy">
                  No stays match your filters
                </p>
                <Button onClick={clearAll} className="mt-4" variant="outline">
                  Clear all filters
                </Button>
              </div>
            ) : view === "map" ? (
              <div className="h-[70vh] overflow-hidden rounded-2xl border border-border">
                <ClusterMap
                  center={[56.0, 11.5]}
                  zoom={7}
                  markers={mapMarkers}
                  height="100%"
                />
              </div>
            ) : (
              <div
                className={cn(
                  view === "grid"
                    ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-5"
                )}
              >
                {filtered.map((h) => (
                  <HotelCard key={h.id} hotel={h} layout={view} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
