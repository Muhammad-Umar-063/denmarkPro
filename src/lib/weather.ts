/**
 * Mock monthly weather averages (DEMO — no weather API).
 *
 * A Danish maritime-climate baseline with small, deterministic per-region
 * offsets. Used by the destination detail page weather widget.
 */

import type { MonthlyWeather, Region } from "@/data/types";

interface Baseline {
  month: string;
  highC: number;
  lowC: number;
  condition: string;
}

const BASELINE: Baseline[] = [
  { month: "Jan", highC: 3, lowC: -1, condition: "Snowy" },
  { month: "Feb", highC: 3, lowC: -2, condition: "Cloudy" },
  { month: "Mar", highC: 6, lowC: 0, condition: "Cloudy" },
  { month: "Apr", highC: 11, lowC: 3, condition: "Rainy" },
  { month: "May", highC: 16, lowC: 8, condition: "Sunny" },
  { month: "Jun", highC: 19, lowC: 11, condition: "Sunny" },
  { month: "Jul", highC: 22, lowC: 13, condition: "Sunny" },
  { month: "Aug", highC: 21, lowC: 13, condition: "Sunny" },
  { month: "Sep", highC: 17, lowC: 10, condition: "Cloudy" },
  { month: "Oct", highC: 12, lowC: 7, condition: "Rainy" },
  { month: "Nov", highC: 7, lowC: 3, condition: "Windy" },
  { month: "Dec", highC: 4, lowC: 0, condition: "Snowy" },
];

/** Per-region temperature offset (°C) and sunny boost. */
function regionOffset(region: Region): { temp: number; sunnier: boolean } {
  switch (region) {
    case "North Denmark":
      return { temp: -1, sunnier: false };
    case "Bornholm":
      return { temp: 1, sunnier: true }; // most sunshine in Denmark
    case "Capital Region":
    case "Zealand":
      return { temp: 0, sunnier: true };
    default:
      return { temp: 0, sunnier: false };
  }
}

export function monthlyWeather(region: Region): MonthlyWeather[] {
  const { temp, sunnier } = regionOffset(region);
  return BASELINE.map((b) => ({
    month: b.month,
    highC: b.highC + temp,
    lowC: b.lowC + temp,
    condition:
      sunnier && b.condition === "Cloudy" ? "Sunny" : b.condition,
  }));
}
