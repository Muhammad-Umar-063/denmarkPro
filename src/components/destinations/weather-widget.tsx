import * as React from "react";
import {
  Cloud,
  CloudRain,
  Snowflake,
  Sun,
  Wind,
  type LucideIcon,
} from "lucide-react";
import type { MonthlyWeather } from "@/data/types";

const ICONS: Record<string, LucideIcon> = {
  Sunny: Sun,
  Cloudy: Cloud,
  Rainy: CloudRain,
  Snowy: Snowflake,
  Windy: Wind,
};

const ICON_COLORS: Record<string, string> = {
  Sunny: "text-amber-500",
  Cloudy: "text-slate-400",
  Rainy: "text-sky-500",
  Snowy: "text-sky-300",
  Windy: "text-slate-400",
};

export function WeatherWidget({ weather }: { weather: MonthlyWeather[] }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
      {weather.map((m) => {
        const Icon = ICONS[m.condition] ?? Cloud;
        return (
          <div
            key={m.month}
            className="flex min-w-[68px] flex-1 flex-col items-center gap-1 rounded-xl border border-border bg-card px-2 py-3 text-center"
          >
            <span className="text-xs font-semibold text-muted-foreground">
              {m.month}
            </span>
            <Icon
              className={`h-5 w-5 ${ICON_COLORS[m.condition] ?? "text-slate-400"}`}
            />
            <span className="text-sm font-bold text-danish-navy">
              {m.highC}°
            </span>
            <span className="text-xs text-muted-foreground">{m.lowC}°</span>
          </div>
        );
      })}
    </div>
  );
}
