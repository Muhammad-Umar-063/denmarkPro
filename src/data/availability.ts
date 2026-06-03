/**
 * VisitDenmark Pro — DEMO availability (Phase 2).
 *
 * Generated programmatically and DETERMINISTICALLY (a seeded hash of
 * packageId + date) so the server and client render identical calendars — no
 * hydration mismatch, and no Math.random/Date.now at module load.
 *
 * Anchored to a fixed start date for the demo. ~70 consecutive departure days
 * per package with a realistic mix of available / limited / full.
 */

import type { AvailabilityDay, AvailabilityStatus } from "@/data/types";
import { packages } from "@/data/packages";

/** Demo "season start" the availability calendar opens on. */
export const AVAILABILITY_START = "2026-06-01";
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
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(
    d.getUTCDate()
  )}`;
}

function buildDay(packageId: string, date: string): AvailabilityDay {
  const r = seededUnit(packageId + date);
  let status: AvailabilityStatus;
  let spotsLeft: number;
  if (r < 0.14) {
    status = "full";
    spotsLeft = 0;
  } else if (r < 0.4) {
    status = "limited";
    spotsLeft = 1 + Math.floor(seededUnit(date + packageId) * 4); // 1–4
  } else {
    status = "available";
    spotsLeft = 6 + Math.floor(seededUnit(`x${packageId}${date}`) * 15); // 6–20
  }
  return { packageId, date, status, spotsLeft };
}

const start = new Date(`${AVAILABILITY_START}T00:00:00Z`);

export const availability: AvailabilityDay[] = packages.flatMap((pkg) => {
  const days: AvailabilityDay[] = [];
  for (let i = 0; i < DAYS; i++) {
    const date = toISO(new Date(start.getTime() + i * MS_PER_DAY));
    days.push(buildDay(pkg.slug, date));
  }
  return days;
});
