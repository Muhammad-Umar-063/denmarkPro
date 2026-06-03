"use client";

import * as React from "react";
import L from "leaflet";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";

import type { MapMarker, MapProps } from "./map-types";
import { pinIcon } from "./pin";

function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) =>
    c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;"
  );
}

function popupHtml(m: MapMarker): string {
  return `<div style="width:200px;font-family:inherit">
    ${
      m.image
        ? `<img src="${esc(m.image)}" alt="" style="width:100%;height:96px;object-fit:cover;border-radius:8px;margin-bottom:6px" />`
        : ""
    }
    <div style="font-weight:700;color:#14213D;font-size:14px;line-height:1.2">${esc(m.title)}</div>
    ${m.description ? `<div style="color:#64748b;font-size:12px;margin-top:2px">${esc(m.description)}</div>` : ""}
    ${m.price ? `<div style="color:#C60C30;font-weight:700;font-size:13px;margin-top:4px">${esc(m.price)}</div>` : ""}
    ${
      m.href
        ? `<a href="${esc(m.href)}" style="display:inline-block;margin-top:8px;color:#4DA8DA;font-weight:600;font-size:12px;text-decoration:none">View details →</a>`
        : ""
    }
  </div>`;
}

function ClusterLayer({ markers }: { markers: MapMarker[] }) {
  const map = useMap();
  React.useEffect(() => {
    const group = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 55,
      chunkedLoading: true,
    });
    markers.forEach((m) => {
      const marker = L.marker([m.lat, m.lng], { icon: pinIcon(m.type) });
      marker.bindPopup(popupHtml(m), { minWidth: 200, closeButton: true });
      group.addLayer(marker);
    });
    map.addLayer(group);
    return () => {
      map.removeLayer(group);
    };
  }, [map, markers]);
  return null;
}

export function ClusterMapInner({
  center,
  zoom = 7,
  markers,
  className,
  height = "100%",
  scrollWheelZoom = true,
}: MapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom={scrollWheelZoom}
      className={className}
      style={{ height, width: "100%", zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClusterLayer markers={markers} />
    </MapContainer>
  );
}
