import L from "leaflet";
import type { MarkerType } from "./map-types";

export const TYPE_COLORS: Record<MarkerType, string> = {
  tour: "#C60C30",
  hotel: "#14213D",
  attraction: "#4DA8DA",
  transport: "#6B7280",
  food: "#D97706",
  pin: "#C60C30",
};

export const TYPE_LABELS: Record<MarkerType, string> = {
  tour: "Tours",
  hotel: "Hotels",
  attraction: "Attractions",
  transport: "Transport",
  food: "Food",
  pin: "Place",
};

const ICON_SVG: Record<MarkerType, string> = {
  tour: '<rect x="3" y="6" width="15" height="11" rx="2"/><path d="M3 12h15"/><circle cx="7" cy="19" r="1"/><circle cx="14" cy="19" r="1"/>',
  hotel:
    '<path d="M2 17V8h12a4 4 0 0 1 4 4v5"/><path d="M2 13h16"/><circle cx="6.5" cy="11" r="1.2"/>',
  attraction:
    '<polygon points="12 2 15 9 22 9.5 17 14 18.5 21 12 17 5.5 21 7 14 2 9.5 9 9"/>',
  transport: '<path d="M2 12l19-6-6 19-3.5-8.5L2 12z"/>',
  food: '<path d="M7 3v18"/><path d="M5 3v6a2 2 0 0 0 4 0V3"/><path d="M17 3v18"/><path d="M17 3c-1.6 0-2.6 2-2.6 5s1 4 2.6 4"/>',
  pin: '<circle cx="12" cy="12" r="4" fill="white" stroke="none"/>',
};

const cache = new Map<MarkerType, L.DivIcon>();

export function pinIcon(type: MarkerType = "pin"): L.DivIcon {
  const cached = cache.get(type);
  if (cached) return cached;
  const color = TYPE_COLORS[type];
  const html = `<div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9999px;background:${color};border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.35);">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICON_SVG[type]}</svg>
  </div>`;
  const icon = L.divIcon({
    html,
    className: "vdp-pin",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -16],
  });
  cache.set(type, icon);
  return icon;
}
