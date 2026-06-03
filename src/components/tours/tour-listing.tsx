"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  LayoutGrid,
  List,
  Map as MapIcon,
  SlidersHorizontal,
  X,
  Check,
  Search,
} from "lucide-react";

import type {
  Package,
  Category,
  Region,
  Difficulty,
  GroupType,
  Season,
} from "@/data/types";
import { Container } from "@/components/common/container";
import { PackageCard } from "@/components/cards/package-card";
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
import { useCurrency } from "@/components/providers";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const CATEGORIES: Category[] = [
  "Cultural",
  "Adventure",
  "Family",
  "Luxury",
  "Budget",
  "Eco/Nature",
  "Foodie",
];
const REGIONS: Region[] = [
  "Capital Region",
  "Zealand",
  "Funen",
  "Southern Denmark",
  "Central Denmark",
  "North Denmark",
  "Bornholm",
];
const GROUPS: GroupType[] = ["Solo", "Couple", "Family", "Group", "Any"];
const DIFFICULTIES: Difficulty[] = ["Easy", "Moderate", "Challenging"];
const SEASONS: Season[] = ["Spring", "Summer", "Autumn", "Winter", "All Year"];
const DURATIONS = [
  { key: "1", label: "1 day" },
  { key: "2-3", label: "2–3 days" },
  { key: "4-7", label: "4–7 days" },
  { key: "7+", label: "7+ days" },
];
const SORTS = [
  { key: "popularity", label: "Popularity" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "rating", label: "Top rated" },
  { key: "duration", label: "Duration" },
];

const PRICE_MIN = 0;
const PRICE_MAX = 25000;

function matchDuration(key: string, days: number): boolean {
  switch (key) {
    case "1":
      return days === 1;
    case "2-3":
      return days >= 2 && days <= 3;
    case "4-7":
      return days >= 4 && days <= 7;
    case "7+":
      return days > 7;
    default:
      return true;
  }
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-danish-red bg-danish-red text-white"
          : "border-border bg-white text-danish-navy hover:border-danish-sky hover:bg-secondary"
      )}
    >
      {active && <Check className="h-3.5 w-3.5" />}
      {label}
    </button>
  );
}

function FilterSection({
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

export function TourListing({
  packages,
  title,
  subtitle,
}: {
  packages: Package[];
  title: string;
  subtitle: string;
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

  const cats = getList("cat");
  const regions = getList("region");
  const durs = getList("dur");
  const groups = getList("group");
  const diffs = getList("diff");
  const seasons = getList("season");
  const pmin = Number(sp.get("pmin")) || PRICE_MIN;
  const pmax = Number(sp.get("pmax")) || PRICE_MAX;
  const sort = sp.get("sort") || "popularity";
  const viewParam = sp.get("view");
  const view: "grid" | "list" | "map" =
    viewParam === "list" || viewParam === "map" ? viewParam : "grid";

  const [price, setPrice] = React.useState<[number, number]>([pmin, pmax]);
  React.useEffect(() => {
    setPrice([pmin, pmax]);
  }, [pmin, pmax]);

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
    const list = packages.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (regions.length && !regions.includes(p.region)) return false;
      if (groups.length && !groups.includes(p.groupType)) return false;
      if (diffs.length && !diffs.includes(p.difficulty)) return false;
      if (seasons.length && !seasons.includes(p.season)) return false;
      if (durs.length && !durs.some((k) => matchDuration(k, p.durationDays)))
        return false;
      if (p.basePriceDkk < pmin || p.basePriceDkk > pmax) return false;
      return true;
    });
    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.basePriceDkk - b.basePriceDkk);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.basePriceDkk - a.basePriceDkk);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "duration":
        sorted.sort((a, b) => a.durationDays - b.durationDays);
        break;
      default:
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    }
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    packages,
    cats.join(),
    regions.join(),
    durs.join(),
    groups.join(),
    diffs.join(),
    seasons.join(),
    pmin,
    pmax,
    sort,
  ]);

  const activeCount =
    cats.length +
    regions.length +
    durs.length +
    groups.length +
    diffs.length +
    seasons.length +
    (pmin > PRICE_MIN ? 1 : 0) +
    (pmax < PRICE_MAX ? 1 : 0);

  const mapMarkers = filtered
    .filter((p) => p.meetingPoint)
    .map((p) => ({
      id: p.slug,
      lat: p.meetingPoint!.lat,
      lng: p.meetingPoint!.lng,
      title: p.title,
      type: "tour" as const,
      description: `${p.durationDays}d · ${p.category}`,
      image: p.coverImage,
      price: `from ${formatPrice(p.basePriceDkk, currency)}`,
      href: `/tours/${p.slug}`,
    }));

  const Filters = (
    <div className="divide-y divide-border">
      <FilterSection title="Duration">
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((d) => (
            <FilterChip
              key={d.key}
              label={d.label}
              active={durs.includes(d.key)}
              onClick={() => toggle("dur", d.key)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price per person">
        <Slider
          value={price}
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={500}
          minStepsBetweenThumbs={1}
          onValueChange={(v) => setPrice(v as [number, number])}
          onValueCommit={(v) =>
            setParam({
              pmin: v[0] > PRICE_MIN ? String(v[0]) : undefined,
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
      </FilterSection>

      <FilterSection title="Category">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c}
              label={c}
              active={cats.includes(c)}
              onClick={() => toggle("cat", c)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Region">
        <div className="flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <FilterChip
              key={r}
              label={r}
              active={regions.includes(r)}
              onClick={() => toggle("region", r)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Group type">
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <FilterChip
              key={g}
              label={g}
              active={groups.includes(g)}
              onClick={() => toggle("group", g)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Difficulty">
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map((d) => (
            <FilterChip
              key={d}
              label={d}
              active={diffs.includes(d)}
              onClick={() => toggle("diff", d)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Season">
        <div className="flex flex-wrap gap-2">
          {SEASONS.map((s) => (
            <FilterChip
              key={s}
              label={s}
              active={seasons.includes(s)}
              onClick={() => toggle("season", s)}
            />
          ))}
        </div>
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* Page header band */}
      <div className="border-b border-border bg-danish-cream">
        <Container className="py-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-danish-red">
            Explore Denmark
          </p>
          <h1 className="mt-1 font-heading text-4xl font-extrabold text-danish-navy">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{subtitle}</p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex gap-8">
          {/* Desktop sidebar */}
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

          {/* Results */}
          <div className="min-w-0 flex-1">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-danish-navy">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "tour" : "tours"} found
              </p>

              <div className="flex items-center gap-2">
                {/* Mobile filter trigger */}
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
                      <SheetTitle className="flex items-center justify-between">
                        Filters
                        <button
                          onClick={clearAll}
                          className="text-sm font-medium text-danish-red hover:underline"
                        >
                          Clear all
                        </button>
                      </SheetTitle>
                    </SheetHeader>
                    {Filters}
                  </SheetContent>
                </Sheet>

                <Select
                  value={sort}
                  onValueChange={(v) => setParam({ sort: v })}
                >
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

            {/* Active filter pills */}
            {activeCount > 0 && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {[
                  ...cats.map((v) => ({ key: "cat", label: v, raw: v })),
                  ...regions.map((v) => ({ key: "region", label: v, raw: v })),
                  ...durs.map((v) => ({
                    key: "dur",
                    label: DURATIONS.find((d) => d.key === v)?.label ?? v,
                    raw: v,
                  })),
                  ...groups.map((v) => ({ key: "group", label: v, raw: v })),
                  ...diffs.map((v) => ({ key: "diff", label: v, raw: v })),
                  ...seasons.map((v) => ({ key: "season", label: v, raw: v })),
                ].map(({ key, label, raw }) => (
                  <button
                    key={`${key}-${raw}`}
                    onClick={() => toggle(key, raw)}
                    className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-danish-navy hover:bg-danish-navy-soft"
                  >
                    {label}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                <button
                  onClick={clearAll}
                  className="text-xs font-semibold text-danish-red hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-secondary/40 py-20 text-center">
                <Search className="h-10 w-10 text-muted-foreground/50" />
                <p className="mt-3 font-heading text-lg font-bold text-danish-navy">
                  No tours match your filters
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try widening your price range or clearing some filters.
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
                {filtered.map((pkg) => (
                  <PackageCard
                    key={pkg.id}
                    pkg={pkg}
                    layout={view === "list" ? "list" : "grid"}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
