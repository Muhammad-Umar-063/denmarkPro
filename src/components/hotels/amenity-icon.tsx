import * as React from "react";
import {
  Wifi,
  Car,
  Waves,
  PawPrint,
  Coffee,
  Dumbbell,
  Sparkles,
  Utensils,
  Wine,
  Flame,
  Users,
  Plane,
  Eye,
  Bike,
  Check,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  "Wi-Fi": Wifi,
  Parking: Car,
  Pool: Waves,
  "Pet-friendly": PawPrint,
  Breakfast: Coffee,
  Gym: Dumbbell,
  Spa: Sparkles,
  Restaurant: Utensils,
  Bar: Wine,
  Sauna: Flame,
  "Family rooms": Users,
  "Airport shuttle": Plane,
  "Sea view": Eye,
  "Bicycle hire": Bike,
};

export function amenityIcon(name: string): LucideIcon {
  return MAP[name] ?? Check;
}

export function AmenityIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = amenityIcon(name);
  return <Icon className={className} />;
}
