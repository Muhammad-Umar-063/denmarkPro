"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import type { MapProps } from "./map-types";

const LeafletMap = dynamic(
  () => import("./leaflet-map").then((m) => m.LeafletMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="grid w-full place-items-center rounded-2xl border border-border bg-secondary"
        style={{ height: "400px" }}
      >
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 animate-pulse text-danish-red" />
          Loading map…
        </span>
      </div>
    ),
  }
);

/** SSR-safe map wrapper. Leaflet needs `window`, so it's client-only. */
export function Map(props: MapProps) {
  return <LeafletMap {...props} />;
}

export type { MapMarker, MapProps } from "./map-types";
