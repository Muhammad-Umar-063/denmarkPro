/**
 * Centralized image helper (DEMO).
 *
 * All photos come from Unsplash's CDN with verified IDs. Keeping every URL in
 * one place means production can swap to licensed Denmark photography (or a
 * real CMS) without touching any component or seed file.
 */

const BASE = "https://images.unsplash.com/photo-";

/** Build a sized, optimized Unsplash URL from a verified photo id. */
export function img(id: string, w = 1200, q = 80): string {
  return `${BASE}${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

/** Themed pools of verified Unsplash photo ids (illustrative placeholders). */
export const PHOTOS = {
  city: [
    "1513622470522-26c3c8a854bc", // Nyhavn, Copenhagen
    "1552560880-2482cef14240", // colourful waterfront houses
    "1444723121867-7a241cacace9", // city skyline
    "1496442226666-8d4d0e62e6e9", // old town street
    "1502602898657-3e91760cbb34", // european boulevard
    "1499856871958-5b9627545d1a", // town square
    "1490806843957-31f4c9a91c65", // architecture
  ],
  nature: [
    "1501785888041-af3ef285b470", // lake & mountains
    "1506744038136-46273834b3fb", // forest lake
    "1476514525535-07fb3b4ae5f1", // green hills
    "1469854523086-cc02fe5d8800", // open road
    "1490077476659-095159692ab5", // meadow
    "1452573992436-6d508f200b30", // countryside
    "1473625247510-8ceb1760943f", // valley
    "1534430480872-3498386e7856", // cliffs
  ],
  coast: [
    "1500534623283-312aade485b7", // lighthouse coast
    "1507525428034-b723cf961d3e", // beach
    "1519677100203-a0e668c92439", // seaside
    "1503917988258-f87a78e3c995", // harbour
  ],
  food: [
    "1414235077428-338989a2e8c0", // fine dining
    "1517248135467-4c7edcad34c4", // restaurant interior
    "1467003909585-2f8a72700288", // plated dish
    "1504674900247-0877df9cc836", // food spread
  ],
  hotel: [
    "1455587734955-081b22074882", // hotel exterior
    "1566073771259-6a8506099945", // resort
    "1551882547-ff40c63fe5fa", // hotel room
    "1564013799919-ab600027ffc6", // boutique room
  ],
  active: [
    "1490474418585-ba9bad8fd0ea", // cycling
    "1485965120184-e220f721d03e", // bikes
  ],
  misc: [
    "1488646953014-85cb44e25828", // travel flatlay
    "1505761671935-60b3a7427bad", // wanderlust
    "1518684079-3c830dcef090", // landmark
    "1534008897995-27a23e859048", // adventure
    "1561409037-c7be81613c1f", // scenic
    "1558642084-fd07fae5282e", // experience
    "1571867424488-4565932edb41", // discovery
  ],
} as const;

/** A flat, de-duplicated list of every photo id (useful for galleries). */
export const ALL_PHOTOS: string[] = Array.from(
  new Set(Object.values(PHOTOS).flat())
);

/** Deterministic avatar URL for a review author (demo). */
export function avatar(seed: number): string {
  // i.pravatar.cc has ~70 portraits; keep within range and stable per seed.
  return `https://i.pravatar.cc/120?img=${(seed % 70) + 1}`;
}
