export type MarkerType =
  | "tour"
  | "hotel"
  | "attraction"
  | "transport"
  | "food"
  | "pin";

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  type?: MarkerType;
  description?: string;
  image?: string;
  /** Pre-formatted price string, e.g. "from 3.500 kr". */
  price?: string;
  href?: string;
}

export interface MapProps {
  center: [number, number];
  zoom?: number;
  markers: MapMarker[];
  className?: string;
  /** CSS height, e.g. "400px" or "100%". Default 400px. */
  height?: string;
  scrollWheelZoom?: boolean;
}
