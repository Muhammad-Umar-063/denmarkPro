/**
 * VisitDenmark Pro — DEMO hotel room types (Phase 3).
 * Generated deterministically from each hotel's nightly price.
 */

import type { HotelRoomType } from "@/data/types";
import { hotels } from "@/data/hotels";

const round10 = (n: number) => Math.round(n / 10) * 10;

export const hotelRoomTypes: HotelRoomType[] = hotels.flatMap((h) => {
  const base = h.pricePerNightDkk;
  return [
    { hotelId: h.slug, name: "Single" as const, priceDkk: round10(base * 0.8), capacity: 1 },
    { hotelId: h.slug, name: "Double" as const, priceDkk: base, capacity: 2 },
    { hotelId: h.slug, name: "Family" as const, priceDkk: round10(base * 1.5), capacity: 4 },
    { hotelId: h.slug, name: "Suite" as const, priceDkk: round10(base * 1.9), capacity: 2 },
  ];
});
