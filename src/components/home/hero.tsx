"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import {
  CalendarDays,
  ChevronDown,
  MapPin,
  Minus,
  Plus,
  Search,
  Users,
} from "lucide-react";

import type { Destination } from "@/data/types";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Container } from "@/components/common/container";
import { img, PHOTOS } from "@/lib/images";
import { cn } from "@/lib/utils";

const SLIDES = [
  img(PHOTOS.city[0], 1920),
  img(PHOTOS.coast[0], 1920),
  img(PHOTOS.nature[0], 1920),
  img(PHOTOS.city[1], 1920),
];

const TABS = [
  { key: "tours", label: "Tours", href: "/tours" },
  { key: "hotels", label: "Hotels", href: "/hotels" },
  { key: "flights", label: "Flights", href: "/flights" },
  { key: "packages", label: "Packages", href: "/packages" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export function Hero({ destinations }: { destinations: Destination[] }) {
  const router = useRouter();
  const [slide, setSlide] = React.useState(0);
  const [tab, setTab] = React.useState<TabKey>("tours");
  const [destination, setDestination] = React.useState("any");
  const [range, setRange] = React.useState<DateRange | undefined>();
  const [adults, setAdults] = React.useState(2);
  const [children, setChildren] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(
      () => setSlide((s) => (s + 1) % SLIDES.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  const travelers = adults + children;

  const onSearch = () => {
    const params = new URLSearchParams();
    if (destination !== "any") params.set("destination", destination);
    if (range?.from) params.set("from", format(range.from, "yyyy-MM-dd"));
    if (range?.to) params.set("to", format(range.to, "yyyy-MM-dd"));
    params.set("adults", String(adults));
    params.set("children", String(children));
    const base = TABS.find((t) => t.key === tab)!.href;
    router.push(`${base}?${params.toString()}`);
  };

  const dateLabel =
    range?.from && range?.to
      ? `${format(range.from, "d MMM")} – ${format(range.to, "d MMM")}`
      : range?.from
        ? format(range.from, "d MMM")
        : "Add dates";

  return (
    <section className="relative isolate flex min-h-[640px] items-center justify-center overflow-hidden py-20 lg:min-h-[760px]">
      {/* Background crossfade */}
      {SLIDES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={cn(
            "absolute inset-0 -z-10 object-cover transition-opacity duration-1000",
            i === slide ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-danish-navy/70 via-danish-navy/45 to-danish-navy/75" />

      <Container className="w-full">
        <div className="mx-auto max-w-3xl text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
            🇩🇰 Denmark&apos;s curated touring platform
          </span>
          <h1 className="mt-5 text-balance font-heading text-4xl font-extrabold leading-tight drop-shadow-sm sm:text-5xl lg:text-6xl">
            Discover the magic of Denmark
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-white/90 sm:text-lg">
            Hand-crafted tours, characterful hotels and seamless travel — book
            your perfect Danish escape in minutes.
          </p>
        </div>

        {/* Search widget */}
        <div className="mx-auto mt-10 w-full max-w-4xl rounded-3xl bg-white/95 p-3 shadow-soft-lg backdrop-blur sm:p-4">
          {/* Tabs */}
          <div className="mb-3 flex flex-wrap gap-1.5">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  tab === t.key
                    ? "bg-danish-red text-white shadow-sm"
                    : "text-danish-navy hover:bg-secondary"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div className="grid gap-2 md:grid-cols-[1.4fr_1.2fr_1fr_auto]">
            {/* Destination */}
            <div className="flex items-center gap-2 rounded-2xl border border-border bg-white px-3.5 py-1">
              <MapPin className="h-5 w-5 shrink-0 text-danish-red" />
              <div className="w-full">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Destination
                </label>
                <Select value={destination} onValueChange={setDestination}>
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

            {/* Dates */}
            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-2 rounded-2xl border border-border bg-white px-3.5 py-2 text-left transition-colors hover:border-danish-sky">
                  <CalendarDays className="h-5 w-5 shrink-0 text-danish-red" />
                  <div className="w-full">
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

            {/* Travelers */}
            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-2 rounded-2xl border border-border bg-white px-3.5 py-2 text-left transition-colors hover:border-danish-sky">
                  <Users className="h-5 w-5 shrink-0 text-danish-red" />
                  <div className="w-full">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                      Travelers
                    </span>
                    <span className="text-sm font-medium text-danish-navy">
                      {travelers} {travelers === 1 ? "guest" : "guests"}
                    </span>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-64" align="end">
                <Stepper
                  label="Adults"
                  hint="Age 13+"
                  value={adults}
                  min={1}
                  onChange={setAdults}
                />
                <div className="my-3 h-px bg-border" />
                <Stepper
                  label="Children"
                  hint="Age 0–12"
                  value={children}
                  min={0}
                  onChange={setChildren}
                />
              </PopoverContent>
            </Popover>

            {/* CTA */}
            <Button
              size="lg"
              className="h-full min-h-[3.25rem]"
              onClick={onSearch}
            >
              <Search className="h-4 w-4" />
              Search {TABS.find((t) => t.key === tab)!.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Stepper({
  label,
  hint,
  value,
  min,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-danish-navy">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-5 text-center text-sm font-semibold">{value}</span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full"
          disabled={value >= 12}
          onClick={() => onChange(Math.min(12, value + 1))}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
