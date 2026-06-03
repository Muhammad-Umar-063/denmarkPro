"use client";

import * as React from "react";
import Link from "next/link";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import type { MapMarker, MapProps } from "./map-types";
import { pinIcon } from "./pin";

function MarkerPopup({ marker }: { marker: MapMarker }) {
  return (
    <div className="w-52">
      {marker.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={marker.image}
          alt={marker.title}
          className="mb-2 h-24 w-full rounded-lg object-cover"
        />
      )}
      <p className="font-heading text-sm font-bold text-danish-navy">
        {marker.title}
      </p>
      {marker.description && (
        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
          {marker.description}
        </p>
      )}
      {marker.price && (
        <p className="mt-1 text-sm font-semibold text-danish-red">
          {marker.price}
        </p>
      )}
      {marker.href && (
        <Link
          href={marker.href}
          className="mt-2 inline-block text-xs font-semibold text-danish-sky hover:underline"
        >
          View details →
        </Link>
      )}
    </div>
  );
}

export function LeafletMap({
  center,
  zoom = 12,
  markers,
  className,
  height = "400px",
  scrollWheelZoom = false,
}: MapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom={scrollWheelZoom}
      className={className}
      style={{ height, width: "100%", borderRadius: "1rem", zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((m) => (
        <Marker key={m.id} position={[m.lat, m.lng]} icon={pinIcon(m.type)}>
          {(m.title || m.description) && (
            <Popup>
              <MarkerPopup marker={m} />
            </Popup>
          )}
        </Marker>
      ))}
    </MapContainer>
  );
}
