"use client";

import * as React from "react";
import { Bus, BedDouble, Star, Utensils, Plane, Layers } from "lucide-react";

import type { MapMarker, MarkerType } from "@/components/map/map-types";
import { ClusterMap } from "@/components/map/cluster-map";
import { cn } from "@/lib/utils";

const LAYERS: {
  type: MarkerType;
  label: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { type: "tour", label: "Tours", color: "#C60C30", icon: Bus },
  { type: "hotel", label: "Hotels", color: "#14213D", icon: BedDouble },
  { type: "attraction", label: "Attractions", color: "#4DA8DA", icon: Star },
  { type: "food", label: "Food", color: "#D97706", icon: Utensils },
  { type: "transport", label: "Transport", color: "#6B7280", icon: Plane },
];

export function MapExplorer({ markers }: { markers: MapMarker[] }) {
  const [active, setActive] = React.useState<Set<MarkerType>>(
    () => new Set(LAYERS.map((l) => l.type))
  );

  const counts = React.useMemo(() => {
    const c: Partial<Record<MarkerType, number>> = {};
    markers.forEach((m) => {
      const t = m.type ?? "pin";
      c[t] = (c[t] ?? 0) + 1;
    });
    return c;
  }, [markers]);

  const visible = React.useMemo(
    () => markers.filter((m) => active.has(m.type ?? "pin")),
    [markers, active]
  );

  const toggle = (t: MarkerType) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });

  return (
    <div className="relative h-[calc(100vh-6rem)] w-full">
      <ClusterMap
        center={[56.1, 11.4]}
        zoom={7}
        markers={visible}
        height="100%"
      />

      {/* Layer toggle panel */}
      <div className="absolute left-4 top-4 z-[1000] w-56 rounded-2xl border border-border bg-white/95 p-3 shadow-soft-lg backdrop-blur">
        <p className="mb-2 flex items-center gap-1.5 px-1 text-sm font-bold text-danish-navy">
          <Layers className="h-4 w-4 text-danish-red" />
          Map layers
        </p>
        <div className="space-y-1">
          {LAYERS.map((l) => {
            const on = active.has(l.type);
            const Icon = l.icon;
            return (
              <button
                key={l.type}
                onClick={() => toggle(l.type)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors",
                  on
                    ? "bg-secondary text-danish-navy"
                    : "text-muted-foreground hover:bg-secondary/60"
                )}
              >
                <span
                  className={cn(
                    "grid h-6 w-6 place-items-center rounded-md text-white transition-opacity",
                    !on && "opacity-30"
                  )}
                  style={{ backgroundColor: l.color }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="flex-1 text-left">{l.label}</span>
                <span className="text-xs text-muted-foreground">
                  {counts[l.type] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
