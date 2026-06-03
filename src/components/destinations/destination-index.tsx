"use client";

import * as React from "react";
import { Search } from "lucide-react";
import type { Destination, Region } from "@/data/types";
import { Container } from "@/components/common/container";
import { DestinationCard } from "@/components/cards/destination-card";
import { cn } from "@/lib/utils";

const REGIONS: (Region | "All")[] = [
  "All",
  "Capital Region",
  "Zealand",
  "Funen",
  "Southern Denmark",
  "Central Denmark",
  "North Denmark",
  "Bornholm",
];

export function DestinationIndex({
  destinations,
}: {
  destinations: Destination[];
}) {
  const [query, setQuery] = React.useState("");
  const [region, setRegion] = React.useState<Region | "All">("All");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      if (region !== "All" && d.region !== region) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.shortDesc.toLowerCase().includes(q)
      );
    });
  }, [destinations, query, region]);

  return (
    <>
      <div className="border-b border-border bg-danish-cream">
        <Container className="py-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-danish-red">
            Where to go
          </p>
          <h1 className="mt-1 font-heading text-4xl font-extrabold text-danish-navy">
            Explore Denmark&apos;s Destinations
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            From buzzing cities to wild coastlines and storybook islands — find
            your next Danish adventure.
          </p>

          <div className="mt-6 flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 shadow-soft sm:max-w-md">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations…"
              className="w-full bg-transparent text-sm text-danish-navy outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {REGIONS.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                  region === r
                    ? "border-danish-red bg-danish-red text-white"
                    : "border-border bg-white text-danish-navy hover:border-danish-sky hover:bg-secondary"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-10">
        <p className="mb-5 text-sm text-muted-foreground">
          <span className="font-semibold text-danish-navy">
            {filtered.length}
          </span>{" "}
          {filtered.length === 1 ? "destination" : "destinations"}
        </p>
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No destinations match your search.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
