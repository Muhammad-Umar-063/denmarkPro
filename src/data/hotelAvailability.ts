/**
 * VisitDenmark Pro — DEMO hotel availability (Phase 3).
 * Deterministic (seeded hash) so server/client render identically. ~70 days
 * from a fixed start, with nightly price varying around the hotel base + a
 * small weekend premium.
 */

import type { HotelAvailabilityDay } from "@/data/types";
import { hotels } from "@/data/hotels";

export const HOTEL_AVAILABILITY_START = "2026-06-01";
const DAYS = 70;
const MS_PER_DAY = 86_400_000;

function seededUnit(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}
function toISO(d: Date): string {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

const start = new Date(`${HOTEL_AVAILABILITY_START}T00:00:00Z`);

export const hotelAvailability: HotelAvailabilityDay[] = hotels.flatMap((hotel) => {
  const days: HotelAvailabilityDay[] = [];
  for (let i = 0; i < DAYS; i++) {
    const d = new Date(start.getTime() + i * MS_PER_DAY);
    const date = toISO(d);
    const r = seededUnit(hotel.slug + date);
    const weekend = [0, 6].includes(d.getUTCDay());
    const factor = 0.9 + seededUnit(`p${hotel.slug}${date}`) * 0.35;
    const price = Math.round(
      (hotel.pricePerNightDkk * factor * (weekend ? 1.12 : 1)) / 10
    ) * 10;
    days.push({
      hotelId: hotel.slug,
      date,
      available: r > 0.12,
      priceDkk: price,
    });
  }
  return days;
});
