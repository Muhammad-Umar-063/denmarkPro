import type { Metadata } from "next";

import { MapExplorer } from "@/components/map/map-explorer";
import type { MapMarker } from "@/components/map/map-types";
import {
  getPackages,
  getHotels,
  getDestinations,
  getFoodStops,
  getAirports,
} from "@/lib/data";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Explore the map",
  description: "Tours, hotels, attractions, food and transport across Denmark.",
};

function buildMarkers(): MapMarker[] {
  const markers: MapMarker[] = [];

  for (const p of getPackages()) {
    if (!p.meetingPoint) continue;
    markers.push({
      id: `tour-${p.slug}`,
      lat: p.meetingPoint.lat,
      lng: p.meetingPoint.lng,
      title: p.title,
      type: "tour",
      description: `${p.durationDays}d · ${p.category}`,
      image: p.coverImage,
      price: `from ${formatPrice(p.basePriceDkk, "DKK")}`,
      href: `/tours/${p.slug}`,
    });
  }

  for (const h of getHotels()) {
    markers.push({
      id: `hotel-${h.slug}`,
      lat: h.lat,
      lng: h.lng,
      title: h.name,
      type: "hotel",
      description: `${h.type} · ${h.guestRating.toFixed(1)}/10`,
      image: h.images[0],
      price: `${formatPrice(h.pricePerNightDkk, "DKK")} / night`,
      href: `/hotels/${h.slug}`,
    });
  }

  for (const d of getDestinations()) {
    (d.attractions ?? []).forEach((a, i) => {
      markers.push({
        id: `attr-${d.slug}-${i}`,
        lat: a.lat,
        lng: a.lng,
        title: a.name,
        type: "attraction",
        description: a.description,
        image: a.photo,
        href: `/destinations/${d.slug}`,
      });
    });
  }

  for (const f of getFoodStops()) {
    markers.push({
      id: `food-${f.id}`,
      lat: f.lat,
      lng: f.lng,
      title: f.name,
      type: "food",
      description: `${f.city} · ${f.description}`,
      image: f.image,
    });
  }

  for (const a of getAirports()) {
    if (a.country !== "Denmark") continue;
    markers.push({
      id: `apt-${a.iata}`,
      lat: a.lat,
      lng: a.lng,
      title: a.name,
      type: "transport",
      description: `${a.city} Airport (${a.iata})`,
    });
  }

  return markers;
}

export default function MapPage() {
  const markers = buildMarkers();
  return (
    <div>
      <div className="border-b border-border bg-danish-cream">
        <div className="mx-auto max-w-7xl container-px py-5">
          <h1 className="font-heading text-2xl font-extrabold text-danish-navy">
            Explore Denmark on the map
          </h1>
          <p className="text-sm text-muted-foreground">
            Toggle layers to see tours, hotels, attractions, food stops and
            airports. Markers cluster as you zoom out.
          </p>
        </div>
      </div>
      <MapExplorer markers={markers} />
    </div>
  );
}
