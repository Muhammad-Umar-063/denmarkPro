"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import type { MapProps } from "./map-types";

const Inner = dynamic(
  () => import("./cluster-map-inner").then((m) => m.ClusterMapInner),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full w-full place-items-center bg-secondary">
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 animate-pulse text-danish-red" />
          Loading map…
        </span>
      </div>
    ),
  }
);

/** SSR-safe clustered map (leaflet.markercluster). Client-only. */
export function ClusterMap(props: MapProps) {
  return <Inner {...props} />;
}
